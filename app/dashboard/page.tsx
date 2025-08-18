"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Header from "@/components/header";
import AvgResponseTime from "@/components/stats/average";
import UptimeChart from "@/components/charts/uptimeChart";
import ResponseTimeChart from "@/components/charts/responseTimeChats";
import ServiceUp from "@/components/stats/serviceUp";
import ServiceDown from "@/components/stats/serviceDown";
import Warning from "@/components/stats/warning";
import MoniterStats from "@/components/moniterStats";
import { BACKEND_URL } from "../config";
import axios from "axios";
import toast from "react-hot-toast";
import { WebsiteTick } from "@/types";
import summarizeLast24Hours from "@/utils/ticksLast24Hours";

export default function Dashboard() {
  const router = useRouter();
  const [websiteTicks, setWebsiteTicks] = useState<WebsiteTick[]>([]);
  const [token, setToken] = useState<string | null>(null);

  const fetchTicks = async (tokenAuth: string) => {
    try {
      const res = await axios.get(`${BACKEND_URL}/get_website_ticks`, {
        headers: {
          Authorization: `${tokenAuth}`,
        },
      });
      setWebsiteTicks(res.data.ticks);
      const data = summarizeLast24Hours(res.data.ticks);
      console.log(data);

      
    } catch (err) {
      toast.error(`Error fetching website ticks: ${err}`);
    }
  };

  useEffect(() => {
    const tokenAuth =
      typeof window !== "undefined"
        ? localStorage.getItem("token") || sessionStorage.getItem("token")
        : null;
    if (!tokenAuth) {
      toast.error("No token found - would redirect to login");
      router.push("/login");
    }

    console.log(tokenAuth);
    setToken(tokenAuth);
    fetchTicks(tokenAuth!);
  }, [router, token]);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <Header></Header>
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <ServiceUp upCount={2}></ServiceUp>
          <ServiceDown downCount={4}></ServiceDown>
          <Warning warningCount={2}></Warning>
          <AvgResponseTime avgResponseTime={1}></AvgResponseTime>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <ResponseTimeChart></ResponseTimeChart>
          <UptimeChart></UptimeChart>
        </div>

        {/* Monitor List */}
        <MoniterStats></MoniterStats>
      </div>
    </div>
  );
}
