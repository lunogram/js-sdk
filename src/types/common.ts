export type JSONValue = string | number | boolean | null | { [key: string]: JSONValue } | JSONValue[]

export interface ClientProps {
    apiKey: string
    /**
     * The UUID of the Lunogram project. Every Client API request is scoped to
     * this project and issued under `/client/projects/{projectId}/...`.
     *
     * Optional for API keys: without it, the project the key belongs to is
     * looked up on the first request. Required for any other credential (e.g. a
     * session token), which cannot look up its own project.
     */
    projectId?: string
    urlEndpoint?: string
}
