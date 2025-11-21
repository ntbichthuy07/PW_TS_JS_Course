import { CLIENT_RENEG_LIMIT } from "tls";

type User = {
    id: number,
    userName: string,
    email: string
}

const userProfile: User = {
    id: 101,
    userName: 'An',
    email: 'an@gmail.com'

}
//const userId =userProfile.id ==
const { id: userId, userName } = userProfile
console.log(userId);

type Options = {
    url: string;
    method: 'GET' | 'POST'
}
function makeApiCall({ url, method = 'GET' }: Options) {
    console.log(`Making ${method} request to: ${url}`);
}

const requestOptions: Options = {
    url: '/api/user',
    method: 'POST'

}
makeApiCall(requestOptions)
