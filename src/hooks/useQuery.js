import { useQuery } from "@tanstack/react-query";
import api from "../api/api";
export const useFetchMyShortUrls=(token, onError)=>{
  return useQuery({
  queryKey: ["my-short-urls"],
  queryFn: async () => {
    return await api.get(
      "http://localhost:8080/api/urls/myurls",   
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: "Bearer " + token,
        },
      }
    );
  },
  
  select: (data) => {
    const sortedData = data.data.sort(
      (a, b)=>new Date(b.createdDate)-new Date(a.createdDate)
    )
    return sortedData;
  },
  onError,
  staleTime: 5000,// we are caching the data for 5s
})};
export const useFetchTotalClicks=(token, onError)=>{//useFetchTotalClicks is our custom hook
    //first param- query key, second param- async function, third param- options object
    return useQuery({
  queryKey: ["url-totalclick"],
  queryFn: async () => {
    return await api.get(
      "http://localhost:8080/api/urls/totalClicks?startDate=2024-01-01&endDate=2027-12-31",
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: "Bearer " + token,
        },
      }
    );
  },
  //select is used to transform the data coming from api into some other format before giving it to component, it is coming from useQuery
  select: (data) => {
     //suppose data from the backend url is this:
                // data.data =>
                    //  {
                    //     "2024-01-01": 120,
                    //     "2024-01-02": 95,
                    //     "2024-01-03": 110,
                    //   };
                //we convert to array because dummy data is also in the form of array
    const convertToArray = Object.keys(data.data).map((key) => ({
      clickDate: key,
      count: data.data[key],
    }));
    return convertToArray;
  },
  onError,
  staleTime: 5000,// we are caching the data for 5s
})};