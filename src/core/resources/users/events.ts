import { UserEvent } from '../../../types'
import { BaseResource } from '../base'

export class UserEventsResource extends BaseResource {
    /**
     * Posts user events for asynchronous processing.
     * @param data - Array of user events
     */
    async post<T = unknown>(data: UserEvent[]): Promise<T> {
        return this.call<T>((projectID) =>
            this.client.POST('/api/client/projects/{projectID}/users/events', {
                params: { path: { projectID } },
                body: data as never,
            }),
        )
    }
}
