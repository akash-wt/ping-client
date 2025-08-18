import { WebsiteTick } from "@/types";

interface WebsiteOverviewCount {
    url: string;
    total: number;
    upCount: number;
    downCount: number;
    avgResponseTime: number;
}

export default function summarizeLast24HoursByWebsite(ticks: WebsiteTick[]): WebsiteOverviewCount[] {
    const now = new Date();
    const cutoff = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    // Filter ticks from the last 24 hours
    const recentTicks = ticks.filter(tick => new Date(tick.createdAt) >= cutoff);

    const websiteMap: Record<string, WebsiteOverviewCount> = {};

    for (const tick of recentTicks) {
        if (!websiteMap[tick.url]) {
            websiteMap[tick.url] = { url: tick.url, total: 0, upCount: 0, downCount: 0, avgResponseTime: 0 };
        }
        const site = websiteMap[tick.url];
        site.total += 1;
        if (tick.status === "Up") site.upCount += 1;
        if (tick.status === "Down") site.downCount += 1;
        site.avgResponseTime += tick.response_time_ms;
    }

    return Object.values(websiteMap).map(site => ({
        ...site,
        avgResponseTime: site.total ? site.avgResponseTime / site.total : 0,
    }));
}
