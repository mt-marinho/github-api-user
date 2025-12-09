import {api} from './api'

export function finUserbyUsername(username: string){
    return api.get(`users/${username}`);
}