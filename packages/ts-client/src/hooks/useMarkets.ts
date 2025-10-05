import useSWR from 'swr';
import { useContext } from 'react';
import { EngineClientContext } from '../provider'; // Assume a React Context Provider for the client

export const useMarkets = () => {
  const client = useContext(EngineClientContext);

  const fetcher = (url: string) => client.request(url, { method: 'GET' });

  const { data, error, isLoading } = useSWR('/markets/', fetcher, {
    revalidateOnFocus: false,
  });

  return {
    markets: data,
    isLoading,
    isError: error,
  };
};
