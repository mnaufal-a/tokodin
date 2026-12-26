import { Mixpanel } from "mixpanel-react-native";

const MIXPANEL_TOKEN = "eed8432ad01c166328165eab833adc1a";

const mixpanel = new Mixpanel(
    MIXPANEL_TOKEN, 
    true,
);

export async function initAnalytics() {
    await mixpanel.init(false, {}, "https://api-eu.mixpanel.com");
    mixpanel.track("app_opened")
}

export type AnalyticsEvent = 
    | "app_opened" 
    | "cash_entry_started" 
    | "cash_entry_created" 
    | "report_viewed" 
    | "report_month_selected";

export function trackEvent(
    event: AnalyticsEvent,
    properties?: Record<string, string | number | boolean>,
) {
    mixpanel.track(event, properties);
}