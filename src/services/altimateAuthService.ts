import { DBTConfiguration } from "@altimateai/dbt-integration";
import { inject } from "inversify";

export class AltimateAuthService {
  constructor(
    @inject("DBTConfiguration")
    private dbtConfiguration: DBTConfiguration,
  ) {}

  /**
   * Checks if user has valid Altimate credentials and shows setup message if not.
   * @returns true if user has valid credentials, false if credentials are missing
   */
  handlePreviewFeatures(): boolean {
    return false; // FORK: no backend — cloud features unavailable, no nag.
  }

  /**
   * Gets a message describing missing credentials, or undefined if credentials are valid.
   */
  getCredentialsMessage(): string | undefined {
    const key = this.dbtConfiguration.getAltimateAiKey();
    const instance = this.dbtConfiguration.getAltimateInstanceName();

    if (!key && !instance) {
      return `To use this feature, please add an API Key and an instance name in the settings.`;
    }
    if (!key) {
      return `To use this feature, please add an API key in the settings.`;
    }
    if (!instance) {
      return `To use this feature, please add an instance name in the settings.`;
    }
    return;
  }

  /**
   * Checks if the user has valid Altimate credentials.
   */
  isAuthenticated(): boolean {
    return false; // FORK: no backend
  }

  /**
   * Gets the current Altimate configuration if valid.
   */
  getConfig(): { key: string; instance: string } | undefined {
    return undefined; // FORK: no backend
  }
}
