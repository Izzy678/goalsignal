import { HttpService } from "@nestjs/axios";
import { Injectable, Logger } from "@nestjs/common";
import { AxiosError } from "axios";
import { firstValueFrom } from "rxjs";
import { AppConfigService } from "../../../config/app-config.service";

export interface OpenAiChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface OpenAiChatCompletionOptions {
  model?: string;
  messages: OpenAiChatMessage[];
  responseFormat?: "json_object" | "text";
  temperature?: number;
}

@Injectable()
export class OpenAiClient {
  private readonly logger = new Logger(OpenAiClient.name);
  private readonly baseUrl = "https://api.openai.com/v1";

  constructor(
    private readonly http: HttpService,
    private readonly config: AppConfigService
  ) {}

  async createChatCompletion(options: OpenAiChatCompletionOptions) {
    const apiKey = this.config.openAiApiKey;
    if (!apiKey) {
      throw new Error("OPENAI_API_KEY is not configured");
    }

    try {
      const response = await firstValueFrom(
        this.http.post<{
          choices: Array<{ message: { content: string } }>;
        }>(
          `${this.baseUrl}/chat/completions`,
          {
            model: options.model ?? "gpt-4o-mini",
            messages: options.messages,
            temperature: options.temperature ?? 0.2,
            response_format: options.responseFormat
              ? { type: options.responseFormat }
              : undefined,
          },
          {
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
          }
        )
      );

      const content = response.data.choices[0]?.message?.content;
      if (!content) {
        throw new Error("OpenAI returned an empty response");
      }

      return content;
    } catch (error) {
      if (error instanceof AxiosError) {
        this.logger.error(
          `OpenAI request failed: ${error.response?.status} ${error.message}`
        );
        throw new Error(`OpenAI request failed: ${error.message}`);
      }
      throw error;
    }
  }

  async createStructuredCompletion<T>(
    options: OpenAiChatCompletionOptions
  ): Promise<T> {
    const content = await this.createChatCompletion({
      ...options,
      responseFormat: "json_object",
    });

    return JSON.parse(content) as T;
  }
}
