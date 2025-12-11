import moment from 'moment';
import { getDebug } from '../helpers/debug';
import { fetchPost } from '../helpers/fetch';
import { BaseScraper } from './base-scraper';
import { ScraperErrorTypes } from './errors';
import { type ScraperLoginResult, type ScraperScrapingResult } from './interface';

const debug = getDebug('beinleumi-api');

// TODO: Replace with actual endpoints found via reverse engineering
const API_URL =
  'https://online.fibi.co.il/wps/myportal/FibiMenu/Online/OnAccountMngment/OnBalanceTrans/PrivateAccountFlow';

type ScraperSpecificCredentials = { username: string; password: string };

class BeinleumiApiScraper extends BaseScraper<ScraperSpecificCredentials> {
  private sessionCookie: string | null = null;

  async login(credentials: ScraperSpecificCredentials): Promise<ScraperLoginResult> {
    debug('Starting login process via API');

    try {
      // TODO: Implement actual login flow
      // This usually involves:
      // 1. Initial request to get cookies/tokens
      // 2. Authentication request with username/password
      // 3. Handling 2FA if applicable

      // Placeholder for login logic
      const loginResponse = await fetchPost(`${API_URL}/login`, {
        username: credentials.username,
        password: credentials.password,
      });

      // Check success (this is hypothetical)
      if (loginResponse && loginResponse.success) {
        this.sessionCookie = 'dummy-session-cookie'; // Extract from response
        return { success: true };
      }

      return { success: false, errorMessage: 'Login failed (Not Implemented)' };
    } catch (e) {
      return { success: false, errorMessage: (e as Error).message };
    }
  }

  async fetchData(): Promise<ScraperScrapingResult> {
    if (!this.sessionCookie) {
      throw new Error('Not logged in');
    }

    debug('Fetching data via API');

    try {
      const defaultStartMoment = moment().subtract(1, 'years').add(1, 'day');
      const startDate = this.options.startDate || defaultStartMoment.toDate();
      debug(`Fetching data starting from ${startDate.toISOString()}`);

      // TODO: Implement actual data fetch
      // const transactions = await fetchPost(`${API_URL}/transactions`, { ... });
      await Promise.resolve(); // Mock async call

      return {
        success: true,
        accounts: [], // Return mapped accounts
      };
    } catch (e) {
      return { success: false, errorType: ScraperErrorTypes.Generic, errorMessage: (e as Error).message };
    }
  }
}

export default BeinleumiApiScraper;
