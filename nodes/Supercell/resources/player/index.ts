import type { INodeProperties } from 'n8n-workflow';
import { userCreateDescription } from './create';
import { playerGetDescription } from './get';

const showOnlyForUsers = {
	resource: ['player'],
};

export const playerDescription: INodeProperties[] = [
	{
		displayName: 'Player',
		name: 'player',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForUsers,
		},
		options: [
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get users',
				description: 'Get many users',
				routing: {
					request: {
						method: 'GET',
						url: '/users',
					},
				},
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a user',
				description: 'Get the data of a single user',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{ toPathSegment($parameter.userId) }}',
					},
				},
			},
			{
				name: 'Create',
				value: 'create',
				action: 'Create a new user',
				description: 'Create a new user',
				routing: {
					request: {
						method: 'POST',
						url: '/users',
					},
				},
			},
		],
		default: 'getAll',
	},
	...playerGetDescription,
	...userCreateDescription,
];
