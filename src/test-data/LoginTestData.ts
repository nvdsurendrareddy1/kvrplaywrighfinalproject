import { userInfo } from 'node:os'

export class LoginTestData {
    static readonly VALID_USER = {
        username: 'testingtesting@gmail.com',
        password: 'testing'
    }

    static readonly INVALID_USER = {
        username: 'abcd@gmail.com',
        password: 'abcd'
    }
}