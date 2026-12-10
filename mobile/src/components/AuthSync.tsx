import { useEffect, useRef } from 'react'
import { useAuth, useUser } from '@clerk/expo'
import { useAuthCallback } from 'hooks/useAuth'
import * as Sentry from '@sentry/react-native'

const AuthSync = () => {
    const { isSignedIn } = useAuth()

    const { user } = useUser();
    const { mutate: SyncUser } = useAuthCallback()

    const hasSynced = useRef(false) // this is used to not run useEffect more than once

    useEffect(() => {
        if (isSignedIn && user && !hasSynced.current) {
            hasSynced.current = true

            SyncUser(undefined, {
                onSuccess: (data) => {
                    console.log(" ✅ User synced with  backend", data.name)
                    Sentry.logger.info(Sentry.logger.fmt`User synced with backend: ${data.name}`, {
                        userId: user.id,
                        userName: data.name,
                    })
                },
                onError: (error) => {
                    hasSynced.current = false;
                    console.log(" ❌ User synced failed from the user", error)
                    Sentry.logger.error(Sentry.logger.fmt`Failed to sync user with backend`, {
                        userId: user.id,
                        error: error instanceof Error ? error.message : String(error)
                    })
                }
            })
        }
    }, [isSignedIn, user, SyncUser])

    return null
}

export default AuthSync