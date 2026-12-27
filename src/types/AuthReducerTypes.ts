export interface AuthReducerInterface {
    currentUser: User | null
}
export interface User {
    id: string,
    email: string,
    firstName: string,
    lastName: string,
    role: string,
    libraries: string[] | null
}