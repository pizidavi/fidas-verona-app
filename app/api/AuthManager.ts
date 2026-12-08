import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { DEVICE_ID } from '../config/constants';
import { GET_DONATIONS, GET_DONOR, POST_LOGIN } from '../config/endpoint';
import { useAuthStore } from '../store';
import { setLocalAuth } from '../store/local';
import type { User } from '../types/entities';
import { SECURE_STORAGE_KEY } from '../types/enums';
import { InternalApplicationError } from '../types/errors';
import type { DonationsResponse, DonorResponse, LoginResponse } from '../types/responses';
import { capitalizeString, stringToDate } from '../utils/formatters';
import { authAxios, unauthAxios } from './axios';

export const postLogin = async (variables: {
  username: string;
  passwordSHA256: string;
}): Promise<User> => {
  try {
    // await unauthAxios.post<BaseResponse<void>>(POST_REGISTER_DEVICE, { dev: DEVICE_ID });
    const response = await unauthAxios.post<LoginResponse>(POST_LOGIN, {
      usr: variables.username,
      pwd: variables.passwordSHA256,
      dev: DEVICE_ID,
    });

    SecureStore.setItem(SECURE_STORAGE_KEY.TOKEN, response.data.token);
    setLocalAuth({
      username: variables.username,
      passwordSHA256: variables.passwordSHA256,
    });

    return await getUser();
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw error;
    } else throw new InternalApplicationError();
  }
};

export const getUser = async (): Promise<User> => {
  try {
    const donorResponse = await authAxios.get<DonorResponse>(GET_DONOR);
    const donationsResponse = await authAxios.get<DonationsResponse>(GET_DONATIONS);
    const donorData = donorResponse.data.data;
    const donationsData = donationsResponse.data.data;

    const user: User = {
      name: capitalizeString(donorData.fullName),
      gender: donorData.sex as User['gender'],
      email: donorData.address.email,
      phone: donorData.address.phone,
      secondaryPhone: donorData.address.phone_alt ? donorData.address.phone_alt : undefined,
      caiCode: donorData.cai,
      birthdate: stringToDate(donorData.birthday, 'dd-mm-yyyy', '-').getTime(),
      province: donorData.section.description,
      donations: donationsData.list.map(donation => ({
        date: new Date(donation.dt).getTime(),
        type:
          donation.bloodType === 1
            ? 'SA'
            : donation.bloodType === 2
              ? 'PL'
              : donation.bloodType === 4
                ? 'PI'
                : 'SA',
      })),
      donations_count: donationsData.stats.total,
      traits: {
        group: donorData.bloodType.ab0,
        rh: donorData.bloodType.rh,
      },
    };
    useAuthStore.setState({ user });
    return user;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw error;
    } else throw new InternalApplicationError();
  }
};
