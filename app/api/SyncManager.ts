import axios, { AxiosError } from 'axios';
import { REPOSITORY_URL } from '../config/constants';
import { GET_LATEST_RELEASE, GET_RELEASES } from '../config/endpoint';
import { InternalApplicationError } from '../types/errors';
import type { GithubReleaseResponse } from '../types/responses';
import { parseUrl } from '../utils/api';

export const getLatestRelease = async () => {
  const url = parseUrl(GET_LATEST_RELEASE, [{ key: 'repo', value: REPOSITORY_URL }]);

  try {
    const response = await axios.get<GithubReleaseResponse>(url);
    return {
      name: response.data.name,
      version: response.data.tag_name.replace(/^v/, ''),
      url: response.data.html_url,
    };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw error;
    } else throw new InternalApplicationError();
  }
};

export const getLatestPreRelease = async () => {
  const url = parseUrl(GET_RELEASES, [{ key: 'repo', value: REPOSITORY_URL }]);

  try {
    const response = await axios.get<GithubReleaseResponse[]>(url);
    const preReleases = response.data.filter(release => release.prerelease);
    if (preReleases.length === 0) throw new AxiosError('Not found', '404');

    return {
      name: preReleases[0].name,
      version: preReleases[0].tag_name.replace(/^v/, ''),
      url: preReleases[0].html_url,
    };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw error;
    } else throw new InternalApplicationError();
  }
};
