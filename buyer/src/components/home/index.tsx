// "use client";
// import BannerSlider from "./bannerSlider";
// import MainHome from "./home";
// import { useMutation, useQuery } from "@tanstack/react-query";
// import {
//   AboutusResponse,
//   ChannelPartner,
//   getAboutUsDataAPiHanlder,
//   getChannelPartnerListApiHandler,
//   getExploreApiHanlder,
//   GetChannelPartnerListPayload,
//   GetChannelPartnerListResponse,
//   GetExplorePayload,
//   GetExploreResponse,
//   getTopProperties,
//   getFeaturedProperties,
//   GetTopPropertiesPayload,
//   GetTopPropertiesResponse,
// } from "@/services/homeService";
// import dynamic from "next/dynamic";
// import { useEffect, useMemo } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { getSelectedCity, setAboutusData } from "@/store/homeHeaderSlice";
// import HeaderDataSync from "../header/HeaderDataSync";
// import { useHeaderStore } from "@/store/useHeaderStore";
// import SuccessStoriesSection from "./successStoriesSection";
// import AppDownloadSection from "./appDownloadSection";
// import AboutCompany from "../AboutCompany";
// import PosterBannerSlider from "../PosterBannerSlider";

// const LazyNeedSection = dynamic(() => import("./needSection"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyRealEstateSection = dynamic(() => import("./realEstetSection"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyAboutUsSection = dynamic(() => import("./aboutUsSection"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyExploreSection = dynamic(() => import("./exploreSection"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyFeaturedProperties = dynamic(() => import("./featureProperties"), { loading: () => <div className="min-h-[200px]" /> });
// const LazySuccessStoriesSection = dynamic(() => import("./successStoriesSection"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyWorkingSection = dynamic(() => import("./workingSection"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyChannelPartnerSection = dynamic(() => import("./channelPartnerSection"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyAppDownloadSection = dynamic(() => import("./appDownloadSection"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyBlogSection = dynamic(() => import("./blogSection"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyHomeFooter = dynamic(() => import("../footer/homeFooter"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyHomeSuccessStories = dynamic(() => import("./homeSuccessStories"), { loading: () => <div className="min-h-[200px]" /> });

// export default function Home({ propertyMasterData, propertyCitiesData }) {
//   const dispatch = useDispatch();
//   const selectedCity = useSelector(getSelectedCity);
//   const { fetchCities } = useHeaderStore();

//   const {
//     mutate: fetchAboutusData
//   } = useMutation({
//     mutationFn: getAboutUsDataAPiHanlder,
//     onSuccess: (response: AboutusResponse) => {
//       dispatch(setAboutusData(response?.configuration))
//     },
//     onError: () => {}
//   });

//   const { data: explorePropertyList } = useQuery({
//     queryKey: ["explore-list", selectedCity?.id ?? null],
//     queryFn: () => {
//       const payload: GetExplorePayload = {
//         ...(selectedCity?.id ? { cityId: selectedCity.id } : {}),
//       };
//       return getExploreApiHanlder(payload);
//     },
//     select: (response: GetExploreResponse) => {
//       return response.propertyTypes;
//     },
//     enabled: Boolean(selectedCity?.id),
//     // staleTime: 60_000,
//   }); 

  

//   const { data } = useQuery({
//     queryKey: ["top-properties-list", selectedCity?.id ?? null],
//     queryFn: () => {
//       const payload: GetTopPropertiesPayload = {
//         cityId: selectedCity?.id ?? null
//       };
//       return getTopProperties(payload);
//     },
//     select: (response: GetTopPropertiesResponse) => {
//       return response;
//     },
//     enabled: Boolean(selectedCity?.id),
//     staleTime: 60_000,
//   });

//   const { data: featuredData } = useQuery({
//     queryKey: ["featured-properties-list", selectedCity?.id ?? null],
//     queryFn: () => {
//       const payload: GetTopPropertiesPayload = {
//         cityId: selectedCity?.id ?? null
//       };
//       return getFeaturedProperties(payload);
//     },
//     select: (response: GetTopPropertiesResponse) => {
//       return response;
//     },
//     enabled: Boolean(selectedCity?.id),
//     staleTime: 60_000,
//   });

//   const { data: channelPartnerList = [] } = useQuery<
//     GetChannelPartnerListResponse,
//     unknown,
//     ChannelPartner[]
//   >({
//     queryKey: ["channel-partner", selectedCity?.name ?? ""],
//     queryFn: () => {
//       const payload: GetChannelPartnerListPayload = {
//         city: selectedCity?.name ?? "",
//         experience: "",
//         limit: "8",
//         page: "1",
//         search: "",
//       };
//       return getChannelPartnerListApiHandler(payload);
//     },
//     select: (response: GetChannelPartnerListResponse) => response?.data ?? [],
//     enabled: Boolean(selectedCity?.name),
//     // Keep the list stable to avoid UI flicker/refresh feel on remount/refetch.
//     // placeholderData: keepPreviousData,
//     // staleTime: 5 * 60_000,
//     refetchOnWindowFocus: false,
//     refetchOnReconnect: true,
//   });



//   useEffect(() => {
//     fetchAboutusData();
//   }, [dispatch, fetchAboutusData]);

//   useEffect(() => {
//     if (!propertyCitiesData) {
//       fetchCities({});
//     }
//   }, [propertyCitiesData, fetchCities]);

//   // const imageSlider = useMemo(
//   //   () => [
//   //     {
//   //       imagePath: "/assets/backgroundSlider/background_slider_1.jpg",
//   //       alt: "Modern luxury home at twilight",
//   //     },
//   //     {
//   //       imagePath: "/assets/backgroundSlider/background_slider_2.png",
//   //       alt: "Premium villa exterior",
//   //     },
//   //     {
//   //       imagePath: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&q=80",
//   //       alt: "Contemporary residential architecture",
//   //     },
//   //     {
//   //       imagePath: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80",
//   //       alt: "Modern villa with pool",
//   //     },
//   //     {
//   //       imagePath: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80",
//   //       alt: "Luxury home exterior",
//   //     },
//   //     {
//   //       imagePath: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1920&q=80",
//   //       alt: "Premium property at sunset",
//   //     },
//   //     {
//   //       imagePath: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1920&q=80",
//   //       alt: "Modern apartment interior",
//   //     },
//   //   ],
//   //   []
//   // );

//   const imageSlider = useMemo(
//     () => [
//       {
//         imagePath: "/assets/backgroundSlider/yugen-new-banner.jpg",
//         alt: "Yugen Goa",
//       },
//       {
//         imagePath: "/assets/backgroundSlider/bannerImage1.avif",
//         alt: "Yugen Goa",
//       },
//       {
//         imagePath: "/assets/backgroundSlider/bannerImage2.avif",
//         alt: "Yugen Goa",
//       },
//       {
//         imagePath: "/assets/backgroundSlider/bannerImage3.avif",
//         alt: "Yugen Goa",
//       },
//       {
//         imagePath: "/assets/backgroundSlider/bannerImage4.jpg",
//         alt: "Yugen Goa",
//       },
//       {
//         imagePath: "/assets/backgroundSlider/bannerImage5.avif",
//         alt: "Yugen Goa",
//       },
//       // {
//       //   imagePath: "/assets/backgroundSlider/yugen-new-banner.jpg",
//       //   alt: "Yugen Goa",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/Tonino.webp",
//       //   alt: "Modern luxury home at twilight",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/Elan.png",
//       //   alt: "Modern luxury home at twilight",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/Godrej.jpeg",
//       //   alt: "Modern luxury home at twilight",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/image-1@md.webp",
//       //   alt: "Modern luxury home at twilight",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/slide3-1.jpeg",
//       //   alt: "Modern luxury home at twilight",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/8.webp",
//       //   alt: "Modern luxury home at twilight",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/4.jpg.webp",
//       //   alt: "Modern luxury home at twilight",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/1.webp",
//       //   alt: "Modern luxury home at twilight",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/yugen-goa-banner.avif",
//       //   alt: "Yugen Goa",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/background_slider_2.png",
//       //   alt: "Premium villa exterior",
//       // },
//       // {
//       //   imagePath: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&q=80",
//       //   alt: "Contemporary residential architecture",
//       // },
//       // {
//       //   imagePath: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80",
//       //   alt: "Modern villa with pool",
//       // },
//       // {
//       //   imagePath: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80",
//       //   alt: "Luxury home exterior",
//       // },
//       // {
//       //   imagePath: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1920&q=80",
//       //   alt: "Premium property at sunset",
//       // },
//       // {
//       //   imagePath: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1920&q=80",
//       //   alt: "Modern apartment interior",
//       // },
//     ],
//     []
//   );

//   return (
//     <div className="overflow-hidden">
//       <HeaderDataSync propertyMasterData={propertyMasterData} propertyCitiesData={propertyCitiesData} />
//       <div className="relative ">
//         <BannerSlider bannerHeight={'min-h-[700px] 2md:min-h-auto 2md:h-[90vh]'} backgroundImages={imageSlider} overlayClass='gradient-overlay' />
//         <MainHome topProperties={data?.properties ?? []} />
//       </div>
//       <div className="my-16 flex justify-center overflow-hidden">
//         <div className="w-[90%] md:w-[75%]">
//           <LazyNeedSection />
//         </div>
//       </div>
//       <div className="bg-[#F2F2F2] flex justify-center overflow-hidden">
//         <div className="my-16 w-[90%] md:w-[75%]">
//           <LazyRealEstateSection />
//         </div>
//       </div>
//       <div className="relative bg-text-black flex justify-center overflow-hidden">
//         <LazyAboutUsSection />
//       </div>
//       {(Array.isArray(explorePropertyList) && explorePropertyList.length > 0 && typeof explorePropertyList[0] !== "undefined") && (
//         <div className="my-16 flex justify-center">
//           <div className="w-[90%] md:w-[75%]">
//             <LazyExploreSection explorePropertyList={explorePropertyList} />
//           </div>
//         </div>
//       )}
//       {Array.isArray(featuredData?.properties) && featuredData?.properties.length > 0 && <div className="bg-[#F2F2F2] flex justify-center">
//         <div className="my-16 w-[90%] md:w-[75%]">
//           <LazyFeaturedProperties topProperties={featuredData?.properties ?? []} />
//         </div>
//       </div>}

//       <PosterBannerSlider/>

//       <div className="relative bg-[#F2F2F2] flex justify-center overflow-hidden">
//             {/* <LazySuccessStoriesSection /> */}
//             <LazyHomeSuccessStories />
//       </div>

//       <div className="relative bg-text-black flex justify-center overflow-hidden">
//         <LazyWorkingSection />
//       </div>
//       {/* {Array.isArray(channelPartnerList) && channelPartnerList.length > 0 && (
//         <div className="bg-[#F2F2F2] flex justify-center overflow-hidden">
//           <div className="my-16 w-[90%] 2md:w-[75%]">
//             <LazyChannelPartnerSection channelPartnerList={channelPartnerList} />
//           </div>
//         </div>
//       )} */}
//       {/* <div className="">
//         <LazyAppDownloadSection />
//       </div> */}
//       {/* <div className="flex justify-center overflow-hidden">
//         <div className="my-16 w-[90%] 2md:w-[75%]">
//           <LazyBlogSection />
//         </div>
//       </div> */}
//       <div className="">
//         <AppDownloadSection/>
//         <AboutCompany/>
//         <LazyHomeFooter />
//       </div>
//     </div>
//   );
// }


// "use client";
// import BannerSlider from "./bannerSlider";
// import MainHome from "./home";
// import { useMutation, useQuery } from "@tanstack/react-query";
// import {
//   AboutusResponse,
//   ChannelPartner,
//   getAboutUsDataAPiHanlder,
//   getChannelPartnerListApiHandler,
//   getExploreApiHanlder,
//   GetChannelPartnerListPayload,
//   GetChannelPartnerListResponse,
//   GetExplorePayload,
//   GetExploreResponse,
//   getTopProperties,
//   getFeaturedProperties,
//   GetTopPropertiesPayload,
//   GetTopPropertiesResponse,
// } from "@/services/homeService";
// import dynamic from "next/dynamic";
// import { useEffect, useMemo } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { getSelectedCity, setAboutusData } from "@/store/homeHeaderSlice";
// import HeaderDataSync from "../header/HeaderDataSync";
// import { useHeaderStore } from "@/store/useHeaderStore";
// import SuccessStoriesSection from "./successStoriesSection";
// import AppDownloadSection from "./appDownloadSection";
// import AboutCompany from "../AboutCompany";
// import PosterBannerSlider from "../PosterBannerSlider";
// import Link from "next/link";

// const LazyNeedSection = dynamic(() => import("./needSection"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyRealEstateSection = dynamic(() => import("./realEstetSection"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyAboutUsSection = dynamic(() => import("./aboutUsSection"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyExploreSection = dynamic(() => import("./exploreSection"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyFeaturedProperties = dynamic(() => import("./featureProperties"), { loading: () => <div className="min-h-[200px]" /> });
// const LazySuccessStoriesSection = dynamic(() => import("./successStoriesSection"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyWorkingSection = dynamic(() => import("./workingSection"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyChannelPartnerSection = dynamic(() => import("./channelPartnerSection"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyAppDownloadSection = dynamic(() => import("./appDownloadSection"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyBlogSection = dynamic(() => import("./blogSection"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyHomeFooter = dynamic(() => import("../footer/homeFooter"), { loading: () => <div className="min-h-[200px]" /> });
// const LazyHomeSuccessStories = dynamic(() => import("./homeSuccessStories"), { loading: () => <div className="min-h-[200px]" /> });

// export default function Home({ propertyMasterData, propertyCitiesData }) {
//   const dispatch = useDispatch();
//   const selectedCity = useSelector(getSelectedCity);
//   const { fetchCities } = useHeaderStore();

//   const {
//     mutate: fetchAboutusData
//   } = useMutation({
//     mutationFn: getAboutUsDataAPiHanlder,
//     onSuccess: (response: AboutusResponse) => {
//       dispatch(setAboutusData(response?.configuration))
//     },
//     onError: () => {}
//   });

//   const { data: explorePropertyList } = useQuery({
//     queryKey: ["explore-list", selectedCity?.id ?? null],
//     queryFn: () => {
//       const payload: GetExplorePayload = {
//         ...(selectedCity?.id ? { cityId: selectedCity.id } : {}),
//       };
//       return getExploreApiHanlder(payload);
//     },
//     select: (response: GetExploreResponse) => {
//       return response.propertyTypes;
//     },
//     enabled: Boolean(selectedCity?.id),
//   }); 

//   const { data } = useQuery({
//     queryKey: ["top-properties-list", selectedCity?.id ?? null],
//     queryFn: () => {
//       const payload: GetTopPropertiesPayload = {
//         cityId: selectedCity?.id ?? null
//       };
//       return getTopProperties(payload);
//     },
//     select: (response: GetTopPropertiesResponse) => {
//       return response;
//     },
//     enabled: Boolean(selectedCity?.id),
//     staleTime: 60_000,
//   });

//   const { data: featuredData } = useQuery({
//     queryKey: ["featured-properties-list", selectedCity?.id ?? null],
//     queryFn: () => {
//       const payload: GetTopPropertiesPayload = {
//         cityId: selectedCity?.id ?? null
//       };
//       return getFeaturedProperties(payload);
//     },
//     select: (response: GetTopPropertiesResponse) => {
//       return response;
//     },
//     enabled: Boolean(selectedCity?.id),
//     staleTime: 60_000,
//   });

//   const { data: channelPartnerList = [] } = useQuery<
//     GetChannelPartnerListResponse,
//     unknown,
//     ChannelPartner[]
//   >({
//     queryKey: ["channel-partner", selectedCity?.name ?? ""],
//     queryFn: () => {
//       const payload: GetChannelPartnerListPayload = {
//         city: selectedCity?.name ?? "",
//         experience: "",
//         limit: "8",
//         page: "1",
//         search: "",
//       };
//       return getChannelPartnerListApiHandler(payload);
//     },
//     select: (response: GetChannelPartnerListResponse) => response?.data ?? [],
//     enabled: Boolean(selectedCity?.name),
//     refetchOnWindowFocus: false,
//     refetchOnReconnect: true,
//   });

//   useEffect(() => {
//     fetchAboutusData();
//   }, [dispatch, fetchAboutusData]);

//   useEffect(() => {
//     if (!propertyCitiesData) {
//       fetchCities({});
//     }
//   }, [propertyCitiesData, fetchCities]);

//   // 1. MOBILE IMAGES 
//   const mobileImageSlider = useMemo(
//     () => [
//       {
//         imagePath: "/assets/backgroundSlider/bannerImage1.avif",
//         alt: "Yugen Goa",
//       },
//       {
//         imagePath: "/assets/backgroundSlider/bannerImage2.avif",
//         alt: "Yugen Goa",
//       },
//       {
//         imagePath: "/assets/backgroundSlider/bannerImage3.avif",
//         alt: "Yugen Goa",
//       },
//       {
//         imagePath: "/assets/backgroundSlider/bannerImage4.jpg",
//         alt: "Yugen Goa",
//       },
//       {
//         imagePath: "/assets/backgroundSlider/bannerImage5.avif",
//         alt: "Yugen Goa",
//       },
//     ],
//     []
//   );

//   // 2. DESKTOP IMAGES
//   const desktopImageSlider = useMemo(
//     () => [
//       {
//         imagePath: "/assets/backgroundSlider/bg1.png",
//         alt: "Yugen Goa",
//       },
//       {
//         imagePath: "/assets/backgroundSlider/bg2.jpg",
//         alt: "Yugen Goa",
//       },
//       {
//         imagePath: "/assets/backgroundSlider/bg3.jpg",
//         alt: "Yugen Goa",
//       },
//       {
//         imagePath: "/assets/backgroundSlider/bg4.jpg",
//         alt: "Yugen Goa",
//       },
//       {
//         imagePath: "/assets/backgroundSlider/bg5.jpg",
//         alt: "Yugen Goa",
//       },

//       // OTHER IMAGES (Leave them as it is)
//       // {
//       //   imagePath: "/assets/backgroundSlider/b.jpg",
//       //   alt: "Yugen Goa",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/c.jpg",
//       //   alt: "Yugen Goa",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/d.jpg",
//       //   alt: "Yugen Goa",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/e.jpg",
//       //   alt: "Yugen Goa",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/Tonino.webp",
//       //   alt: "Modern luxury home at twilight",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/Elan.png",
//       //   alt: "Modern luxury home at twilight",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/Godrej.jpeg",
//       //   alt: "Modern luxury home at twilight",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/image-1@md.webp",
//       //   alt: "Modern luxury home at twilight",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/slide3-1.jpeg",
//       //   alt: "Modern luxury home at twilight",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/8.webp",
//       //   alt: "Modern luxury home at twilight",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/4.jpg.webp",
//       //   alt: "Modern luxury home at twilight",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/1.webp",
//       //   alt: "Modern luxury home at twilight",
//       // },
//       // {
//       //   imagePath: "/assets/backgroundSlider/background_slider_2.png",
//       //   alt: "Premium villa exterior",
//       // },
//     ],
//     []
//   );

//   return (
//     <div className="overflow-hidden">
//       <HeaderDataSync propertyMasterData={propertyMasterData} propertyCitiesData={propertyCitiesData} />

//       <div className="relative">
//         <div className="block md:hidden">
//           <BannerSlider 
//             bannerHeight={'min-h-[520px] h-[75vh]'} 
//             backgroundImages={mobileImageSlider} 
//             showMobileOverlay={true}
//           />
//         </div>

//         <div className="hidden md:block">
//           <BannerSlider 
//             bannerHeight={'min-h-[700px] 2md:min-h-auto 2md:h-[90vh]'} 
//             backgroundImages={desktopImageSlider} 
//             showMobileOverlay={false}
//           />
//         </div>

//         <MainHome topProperties={data?.properties ?? []} />
//       </div>

//       <div className="my-16 flex justify-center overflow-hidden">
//         <div className="w-[90%] md:w-[75%]">
//           <LazyNeedSection />
//         </div>
//       </div>
//       <div className="bg-[#F2F2F2] flex justify-center overflow-hidden">
//         <div className="my-16 w-[90%] md:w-[75%]">
//           <LazyRealEstateSection />
//         </div>
//       </div>
//       <div className="relative bg-text-black flex justify-center overflow-hidden">
//         <LazyAboutUsSection />
//       </div>
//       {(Array.isArray(explorePropertyList) && explorePropertyList.length > 0 && typeof explorePropertyList[0] !== "undefined") && (
//         <div className="my-16 flex justify-center">
//           <div className="w-[90%] md:w-[75%]">
//             <LazyExploreSection explorePropertyList={explorePropertyList} />
//           </div>
//         </div>
//       )}
//       {Array.isArray(featuredData?.properties) && featuredData?.properties.length > 0 && <div className="bg-[#F2F2F2] flex justify-center">
//         <div className="my-16 w-[90%] md:w-[75%]">
//           <LazyFeaturedProperties topProperties={featuredData?.properties ?? []} />
//         </div>
//       </div>}

//       <PosterBannerSlider/>

//       <div className="relative bg-[#F2F2F2] flex justify-center overflow-hidden">
//         <LazyHomeSuccessStories />
//       </div>

//       <div className="relative bg-text-black flex justify-center overflow-hidden">
//         <LazyWorkingSection />
//       </div>

//       <div>
//         <AppDownloadSection/>
//         <AboutCompany/>
//         <LazyHomeFooter />
//       </div>
//     </div>
//   );
// }

"use client";
import BannerSlider from "./bannerSlider";
import MainHome from "./home";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  AboutusResponse,
  ChannelPartner,
  getAboutUsDataAPiHanlder,
  getChannelPartnerListApiHandler,
  getExploreApiHanlder,
  GetChannelPartnerListPayload,
  GetChannelPartnerListResponse,
  GetExplorePayload,
  GetExploreResponse,
  getTopProperties,
  getFeaturedProperties,
  GetTopPropertiesPayload,
  GetTopPropertiesResponse,
} from "@/services/homeService";
import dynamic from "next/dynamic";
import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getSelectedCity, setAboutusData } from "@/store/homeHeaderSlice";
import HeaderDataSync from "../header/HeaderDataSync";
import { useHeaderStore } from "@/store/useHeaderStore";
import SuccessStoriesSection from "./successStoriesSection";
import AppDownloadSection from "./appDownloadSection";
import AboutCompany from "../AboutCompany";
import PosterBannerSlider from "../PosterBannerSlider";
import Link from "next/link";
import DemandHeatMap from "./DemandHeatMap";
import HighDemandProjects from "./HighDemandProjects";
import GiftLaunch from "./GiftLaunch";

const LazyNeedSection = dynamic(() => import("./needSection"), { loading: () => <div className="min-h-[200px]" /> });
const LazyRealEstateSection = dynamic(() => import("./realEstetSection"), { loading: () => <div className="min-h-[200px]" /> });
const LazyAboutUsSection = dynamic(() => import("./aboutUsSection"), { loading: () => <div className="min-h-[200px]" /> });
const LazyExploreSection = dynamic(() => import("./exploreSection"), { loading: () => <div className="min-h-[200px]" /> });
const LazyFeaturedProperties = dynamic(() => import("./featureProperties"), { loading: () => <div className="min-h-[200px]" /> });
const LazySuccessStoriesSection = dynamic(() => import("./successStoriesSection"), { loading: () => <div className="min-h-[200px]" /> });
const LazyWorkingSection = dynamic(() => import("./workingSection"), { loading: () => <div className="min-h-[200px]" /> });
const LazyChannelPartnerSection = dynamic(() => import("./channelPartnerSection"), { loading: () => <div className="min-h-[200px]" /> });
const LazyAppDownloadSection = dynamic(() => import("./appDownloadSection"), { loading: () => <div className="min-h-[200px]" /> });
const LazyBlogSection = dynamic(() => import("./blogSection"), { loading: () => <div className="min-h-[200px]" /> });
const LazyHomeFooter = dynamic(() => import("../footer/homeFooter"), { loading: () => <div className="min-h-[200px]" /> });
const LazyHomeSuccessStories = dynamic(() => import("./homeSuccessStories"), { loading: () => <div className="min-h-[200px]" /> });

export default function Home({ propertyMasterData, propertyCitiesData }) {
  const dispatch = useDispatch();
  const selectedCity = useSelector(getSelectedCity);
  const { fetchCities } = useHeaderStore();

  const {
    mutate: fetchAboutusData
  } = useMutation({
    mutationFn: getAboutUsDataAPiHanlder,
    onSuccess: (response: AboutusResponse) => {
      dispatch(setAboutusData(response?.configuration))
    },
    onError: () => {}
  });

  const { data: explorePropertyList } = useQuery({
    queryKey: ["explore-list", selectedCity?.id ?? null],
    queryFn: () => {
      const payload: GetExplorePayload = {
        ...(selectedCity?.id ? { cityId: selectedCity.id } : {}),
      };
      return getExploreApiHanlder(payload);
    },
    select: (response: GetExploreResponse) => {
      return response.propertyTypes;
    },
    enabled: Boolean(selectedCity?.id),
  }); 

  const { data } = useQuery({
    queryKey: ["top-properties-list", selectedCity?.id ?? null],
    queryFn: () => {
      const payload: GetTopPropertiesPayload = {
        cityId: selectedCity?.id ?? null
      };
      return getTopProperties(payload);
    },
    select: (response: GetTopPropertiesResponse) => {
      return response;
    },
    enabled: Boolean(selectedCity?.id),
    staleTime: 60_000,
  });

  const { data: featuredData } = useQuery({
    queryKey: ["featured-properties-list", selectedCity?.id ?? null],
    queryFn: () => {
      const payload: GetTopPropertiesPayload = {
        cityId: selectedCity?.id ?? null
      };
      return getFeaturedProperties(payload);
    },
    select: (response: GetTopPropertiesResponse) => {
      return response;
    },
    enabled: Boolean(selectedCity?.id),
    staleTime: 60_000,
  });

  const { data: channelPartnerList = [] } = useQuery<
    GetChannelPartnerListResponse,
    unknown,
    ChannelPartner[]
  >({
    queryKey: ["channel-partner", selectedCity?.name ?? ""],
    queryFn: () => {
      const payload: GetChannelPartnerListPayload = {
        city: selectedCity?.name ?? "",
        experience: "",
        limit: "8",
        page: "1",
        search: "",
      };
      return getChannelPartnerListApiHandler(payload);
    },
    select: (response: GetChannelPartnerListResponse) => response?.data ?? [],
    enabled: Boolean(selectedCity?.name),
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
  });

  useEffect(() => {
    fetchAboutusData();
  }, [dispatch, fetchAboutusData]);

  useEffect(() => {
    if (!propertyCitiesData) {
      fetchCities({});
    }
  }, [propertyCitiesData, fetchCities]);

  // 1. MOBILE IMAGES 
  const mobileImageSlider = useMemo(
    () => [
      {
        imagePath: "/assets/backgroundSlider/oryza_mobile.png",
        alt: "oryza",
        targetUrl: "https://kmaglobalproperty.in/the-oryza-sector-88a-gurgaon/"
      },
      {
        imagePath: "/assets/backgroundSlider/verano_mobile.pmg",
        alt: "Verano",
        targetUrl: "https://kmaglobalproperty.in/godrej-verano-sector-63a-gurugram/"
      },
      {
        imagePath: "/assets/backgroundSlider/aeroone_mobile.png",
        alt: "Aeroone",
        targetUrl: "https://kmaglobalproperty.in/mvn-aeroone-sector-37d-gurugram/"
      },
      // {
      //   imagePath: "/assets/backgroundSlider/twoMobile.webp",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/oneMobile.webp",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/threeMobile.webp",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/fourMobile.webp",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/fiveMobile.webp",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/bannerImage1.avif",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/bannerImage2.avif",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/bannerImage3.avif",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/bannerImage4.jpg",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/bannerImage5.avif",
      //   alt: "Yugen Goa",
      // },
    ],
    []
  );

  // 2. DESKTOP IMAGES
  const desktopImageSlider = useMemo(
    () => [
      {
        imagePath: "/assets/backgroundSlider/oryza.webp",
        alt: "oryza",
        targetUrl: "https://kmaglobalproperty.in/the-oryza-sector-88a-gurgaon/"
      },
      {
        imagePath: "/assets/backgroundSlider/verano_new.png",
        alt: "Verano",
        targetUrl: "https://kmaglobalproperty.in/godrej-verano-sector-63a-gurugram/"
      },
      {
        imagePath: "/assets/backgroundSlider/LandT_new.png",
        alt: "Aeroone",
        targetUrl: "https://kmaglobalproperty.in/lt-aravista_sec86/"
      },
      {
        imagePath: "/assets/backgroundSlider/cocoa_new.png",
        alt: "Cocoa",
        targetUrl: "https://kmaglobalproperty.in/cocoa-county/"
      },
      // {
      //   imagePath: "/assets/backgroundSlider/one.webp",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/two.webp",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/three.webp",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/four.webp",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/five.webp",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/bg1.png",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/bg2.jpg",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/bg3.jpg",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/bg4.jpg",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/bg5.jpg",
      //   alt: "Yugen Goa",
      // },

      // OTHER IMAGES (Leave them as it is)
      // {
      //   imagePath: "/assets/backgroundSlider/b.jpg",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/c.jpg",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/d.jpg",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/e.jpg",
      //   alt: "Yugen Goa",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/Tonino.webp",
      //   alt: "Modern luxury home at twilight",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/Elan.png",
      //   alt: "Modern luxury home at twilight",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/Godrej.jpeg",
      //   alt: "Modern luxury home at twilight",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/image-1@md.webp",
      //   alt: "Modern luxury home at twilight",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/slide3-1.jpeg",
      //   alt: "Modern luxury home at twilight",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/8.webp",
      //   alt: "Modern luxury home at twilight",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/4.jpg.webp",
      //   alt: "Modern luxury home at twilight",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/1.webp",
      //   alt: "Modern luxury home at twilight",
      // },
      // {
      //   imagePath: "/assets/backgroundSlider/background_slider_2.png",
      //   alt: "Premium villa exterior",
      // },
    ],
    []
  );

  return (
    <div className="overflow-hidden">
      <HeaderDataSync propertyMasterData={propertyMasterData} propertyCitiesData={propertyCitiesData} />

      <div className="relative">
        <div className="block md:hidden">
          <BannerSlider 
            bannerHeight={'min-h-[520px] h-[100vh]'} 
            backgroundImages={mobileImageSlider} 
            showMobileOverlay={true}
            overlayClass='gradient-overlay'
          />
        </div>

        <div className="hidden md:block">
          <BannerSlider 
            bannerHeight={'min-h-[700px] 2md:min-h-auto 2md:h-[90vh] md:h-[80vh]'} 
            backgroundImages={desktopImageSlider} 
            showMobileOverlay={false}
            overlayClass='gradient-overlay'
          />
        </div>

        <MainHome topProperties={data?.properties ?? []} />
      </div>

      <DemandHeatMap/>
      <GiftLaunch/>

      <div className="my-16 flex justify-center overflow-hidden">
        <div className="w-[90%] md:w-[75%]">
          <LazyNeedSection />
        </div>
      </div>
      <div className="bg-[#F2F2F2] flex justify-center overflow-hidden">
        <div className="my-16 w-[90%] md:w-[75%]">
          <LazyRealEstateSection />
        </div>
      </div>

      <HighDemandProjects/>

      <div className="relative bg-text-black flex justify-center overflow-hidden">
        <LazyAboutUsSection />
      </div>
      {(Array.isArray(explorePropertyList) && explorePropertyList.length > 0 && typeof explorePropertyList[0] !== "undefined") && (
        <div className="my-16 flex justify-center">
          <div className="w-[90%] md:w-[75%]">
            <LazyExploreSection explorePropertyList={explorePropertyList} />
          </div>
        </div>
      )}
      {Array.isArray(featuredData?.properties) && featuredData?.properties.length > 0 && <div className="bg-[#F2F2F2] flex justify-center">
        <div className="my-16 w-[90%] md:w-[75%]">
          <LazyFeaturedProperties topProperties={featuredData?.properties ?? []} />
        </div>
      </div>}

      <PosterBannerSlider/>

      <div className="relative bg-[#F2F2F2] flex justify-center overflow-hidden">
        <LazyHomeSuccessStories />
      </div>

      <div className="relative bg-text-black flex justify-center overflow-hidden">
        <LazyWorkingSection />
      </div>

      <div>
        {/* <AppDownloadSection/> */}
        <AboutCompany/>
        <LazyHomeFooter />
      </div>
    </div>
  );
}