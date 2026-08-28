import { HttpService } from "@nestjs/axios";
import { Injectable, Logger } from "@nestjs/common";
import { AxiosError } from "axios";
import { firstValueFrom } from "rxjs";
import { AppConfigService } from "../../../config/app-config.service";

interface ApiFootballResponse<T> {
  errors: Record<string, string> | string[];
  results: number;
  response: T;
}

@Injectable()
export class ApiFootballClient {
  private readonly logger = new Logger(ApiFootballClient.name);
  private readonly baseUrl = "https://v3.football.api-sports.io";

  constructor(
    private readonly http: HttpService,
    private readonly config: AppConfigService
  ) {}

  async get<T>(endpoint: string, params?: Record<string, string | number | undefined>) {
    const apiKey = this.config.apiFootballKey;
    if (!apiKey) {
      throw new Error("API_FOOTBALL_KEY is not configured");
    }

    try {
      const response = await firstValueFrom(
        this.http.get<ApiFootballResponse<T>>(`${this.baseUrl}${endpoint}`, {
          headers: { "x-apisports-key": apiKey },
          params: Object.fromEntries(
            Object.entries(params ?? {}).filter(([, value]) => value !== undefined)
          ),
        })
      );

      const payload = response.data;
      if (payload.errors && Object.keys(payload.errors).length > 0) {
        this.logger.warn(`API-Football errors: ${JSON.stringify(payload.errors)}`);
      }

      return payload;
    } catch (error) {
      if (error instanceof AxiosError) {
        const status = error.response?.status;
        if (status === 429) {
          throw new Error("API-Football rate limit exceeded");
        }
        throw new Error(
          `API-Football request failed (${status ?? "unknown"}): ${error.message}`
        );
      }
      throw error;
    }
  }
}
