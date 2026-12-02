import { userInfo } from 'node:os'

export class LoginTestData {
    static readonly VALID_USER = {
        username: 'testingtestig@gmail.com',
        password: 'testing'
    }

    static readonly INVALID_USER = {
        username: 'abcd@gmail.com',
        password: 'abcd'
    }
}