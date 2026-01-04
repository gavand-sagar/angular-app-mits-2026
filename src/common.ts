import { InjectionToken } from "@angular/core";


// use pure pipes instead of common utility funnctions like this.
export function getFormatterString(value: string): string {
    const words = value.split(' ')
    const output = [];
    for (const element of words) {
        output.push(capitilized(element))
    }
    return output.join(' ')
}

function capitilized(element: string): any {
    return element.charAt(0).toUpperCase() + element.substring(1).toLowerCase();
}

export const API_URL = new InjectionToken<string>('api_url')

export interface UserSetting {
    username: string,
    email: string
}

export const USER_SETTING = new InjectionToken<UserSetting>('user_settings')