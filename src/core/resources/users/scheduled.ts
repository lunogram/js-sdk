import { BaseResource } from '../base'
import {
    UpsertUserScheduledRequest,
    DeleteUserScheduledRequest,
    ScheduledAcceptedResponse,
} from '../../../types'

/**
 * Resource for managing scheduled user resources.
 */
export class UserScheduledResource extends BaseResource {
    /**
     * Creates or updates a scheduled resource for a user.
     * @param data - Scheduled resource data including name, identifier, scheduledAt, interval, etc.
     * @returns Promise resolving to the accepted scheduled resource
     */
    async upsert(data: UpsertUserScheduledRequest): Promise<ScheduledAcceptedResponse> {
        return this.call<ScheduledAcceptedResponse>((projectID) =>
            this.client.POST('/api/client/projects/{projectID}/users/scheduled', {
                params: { path: { projectID } },
                body: data as never,
            }),
        )
    }

    /**
     * Deletes all scheduled instances for a user with a given resource name.
     * @param data - Delete request with name and identifier
     * @returns Promise resolving when scheduled resource is deleted
     */
    async delete(data: DeleteUserScheduledRequest): Promise<void> {
        await this.call<void>((projectID) =>
            this.client.DELETE('/api/client/projects/{projectID}/users/scheduled', {
                params: { path: { projectID } },
                body: data as never,
            }),
        )
    }
}
