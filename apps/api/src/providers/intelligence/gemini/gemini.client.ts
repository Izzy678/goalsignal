import { HttpService } from "@nestjs/axios";
import { Injectable, Logger } from "@nestjs/common";
import { AxiosError } from "axios";
import { firstValueFrom } from "rxjs";
import { AppConfigService } from "../../../config/app-config.service";

export interface GeminiMessage {
  role: "user" | "model";
  parts: Array<{ text: string }>;
}

export interface GeminiGenerateContentOptions {
  model?: string;
  systemInstruction?: string;
  messages: GeminiMessage[];
  responseFormat?: "json" | "text";
  temperature?: number;
}

interface GeminiGenerateContentResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
}

@Injectable()
export class GeminiClient {
  private readonly logger = new Logger(GeminiClient.name);
  private readonly baseUrl = "https://generativelanguage.googleapis.com/v1beta";

  constructor(
    private readonly http: HttpService,
    private readonly config: AppConfigService
  ) {}

  async generateContent(options: GeminiGenerateContentOptions) {
    const apiKey = this.config.geminiApiKey;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured");
    }

    const model = options.model ?? this.config.geminiModel;

    try {
      const response = await firstValueFrom(
        this.http.post<GeminiGenerateContentResponse>(
          `${this.baseUrl}/models/${model}:generateContent`,
          {
            systemInstruction: options.systemInstruction
              ? { parts: [{ text: options.systemInstruction }] }
              : undefined,
            contents: options.messages,
            generationConfig: {
              temperature: options.temperature ?? 0.2,
              responseMimeType:
                options.responseFormat === "json"
                  ? "application/json"
                  : "text/plain",
            },
          },
          {
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": apiKey,
            },
          }
        )
      );

      const content =
        response.data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";

      if (!content) {
        throw new Error("Gemini returned an empty response");
      }

      return content;
    } catch (error) {
      if (error instanceof AxiosError) {
        this.logger.error(
          `Gemini request failed: ${error.response?.status} ${error.message}`
        );
        throw new Error(`Gemini request failed: ${error.message}`);
      }
      throw error;
    }
  }

  async generateStructuredContent<T>(options: GeminiGenerateContentOptions) {
    const content = await this.generateContent({
      ...options,
      responseFormat: "json",
    });

    return JSON.parse(content) as T;
  }
}
