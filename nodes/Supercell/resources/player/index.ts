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
				name: 'Player Data',
				value: 'player',
				action: 'Get player data',
				description: 'Get player data',
				routing: {
					request: {
						method: 'GET',
						url: '=/players/{{ encodeURIComponent($parameter["tag"]) }}',
					},
				},
			},
			{
				name: 'Battlelog',
				value: 'battlelog',
				action: 'Get battlelog data',
				description: 'Get battlelog data',
				routing: {
					request: {
						method: 'GET',
						url: '=/players/{{ encodeURIComponent($parameter["tag"]) }}/battlelog',
					},
				},
			},
			{
				name: 'League History',
				value: 'leaguehistory',
				action: 'Get player league history',
				description: 'Get player league history',
				routing: {
					request: {
						method: 'POST',
						url: '=/players/{{ encodeURIComponent($parameter["tag"]) }}/leaguehistory',
					},
				},
			},
		],
		default: 'player',
	},
	...playerGetDescription,
	...userCreateDescription,
];
