import BaseEndpoint from "../../core/endpoint/BaseEndpoint"
import { Definition } from "../../core/endpoint/decorators/Definition"

export class KeysModel extends BaseEndpoint {
	devices = new KeysDevicesMethods()
	users = new KeysUsersMethods()
	channels = new KeysChannelsMethods()
	backup = new KeysBackupMethods()
}

class KeysDevicesMethods extends BaseEndpoint {
	/**
	 * List the devices registered for the current user.
	 */
	@Definition(() => ({
		method: "GET",
		url: "/keys/devices",
	}))
	list!: () => Promise<Record<string, any>>

	/**
	 * Register or update a device public key bundle.
	 */
	@Definition((payload) => ({
		method: "POST",
		url: "/keys/devices",
		data: payload,
	}))
	register!: (payload: Record<string, any>) => Promise<Record<string, any>>

	/**
	 * Revoke a device so it stops receiving new keys.
	 */
	@Definition((device_id) => ({
		method: "DELETE",
		url: `/keys/devices/${device_id}`,
	}))
	revoke!: (device_id: string) => Promise<Record<string, any>>

	/**
	 * Upload one time prekeys for a device.
	 */
	@Definition((device_id, payload) => ({
		method: "POST",
		url: `/keys/devices/${device_id}/prekeys`,
		data: payload,
	}))
	uploadPrekeys!: (
		device_id: string,
		payload: Record<string, any>,
	) => Promise<Record<string, any>>
}

class KeysUsersMethods extends BaseEndpoint {
	/**
	 * Fetch the device bundles of a user, consuming one prekey per device.
	 */
	@Definition((user_id, params) => ({
		method: "GET",
		url: `/keys/users/${user_id}/bundle`,
		params: params,
	}))
	getBundle!: (
		user_id: string,
		params?: { consume?: boolean },
	) => Promise<Record<string, any>>

	/**
	 * Fetch the device bundles of several users.
	 */
	@Definition((payload) => ({
		method: "POST",
		url: "/keys/users/bundles",
		data: payload,
	}))
	getBundles!: (payload: {
		user_ids: string[]
		consume?: boolean
	}) => Promise<Record<string, any>>
}

class KeysChannelsMethods extends BaseEndpoint {
	/**
	 * Get the channel scope, current epoch and member device bundles.
	 */
	@Definition((channel_id, params) => ({
		method: "GET",
		url: `/keys/channels/${channel_id}/context`,
		params: params,
	}))
	getContext!: (
		channel_id: string,
		params?: { group_id?: string; peer_user_id?: string },
	) => Promise<Record<string, any>>

	/**
	 * Get the current key epoch of a channel.
	 */
	@Definition((channel_id, params) => ({
		method: "GET",
		url: `/keys/channels/${channel_id}/epochs`,
		params: params,
	}))
	getEpoch!: (
		channel_id: string,
		params?: { group_id?: string; peer_user_id?: string },
	) => Promise<Record<string, any>>

	/**
	 * Create a new key epoch for a channel.
	 */
	@Definition((channel_id, payload) => ({
		method: "POST",
		url: `/keys/channels/${channel_id}/epochs`,
		data: payload,
	}))
	createEpoch!: (
		channel_id: string,
		payload: Record<string, any>,
	) => Promise<Record<string, any>>

	/**
	 * Get the key envelopes of an epoch for the current user.
	 */
	@Definition((channel_id, epoch, params) => ({
		method: "GET",
		url: `/keys/channels/${channel_id}/epochs/${epoch}/envelopes`,
		params: params,
	}))
	getEnvelopes!: (
		channel_id: string,
		epoch: number | string,
		params?: { all?: boolean; group_id?: string; peer_user_id?: string },
	) => Promise<Record<string, any>>

	/**
	 * Upload key envelopes for an epoch.
	 */
	@Definition((channel_id, epoch, payload) => ({
		method: "POST",
		url: `/keys/channels/${channel_id}/epochs/${epoch}/envelopes`,
		data: payload,
	}))
	uploadEnvelopes!: (
		channel_id: string,
		epoch: number | string,
		payload: Record<string, any>,
	) => Promise<Record<string, any>>
}

class KeysBackupMethods extends BaseEndpoint {
	/**
	 * Fetch the opaque encrypted identity backup of the current user.
	 */
	@Definition(() => ({
		method: "GET",
		url: "/keys/backup",
	}))
	get!: () => Promise<Record<string, any>>

	/**
	 * Store an opaque encrypted identity backup for the current user.
	 */
	@Definition((payload) => ({
		method: "PUT",
		url: "/keys/backup",
		data: payload,
	}))
	put!: (payload: Record<string, any>) => Promise<Record<string, any>>
}

export default new KeysModel()
