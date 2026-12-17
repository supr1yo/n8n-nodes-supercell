import type { INodeProperties } from 'n8n-workflow';

const showOnlyForClans = {
	resource: ['clan'],
};

export const clanDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForClans,
		},
		options: [
			// TODO: Search by name (needs its own "name" field instead of the shared tag)
			/*
			{
				name: 'Search By Name',
				value: 'searchByName',
				action: 'Search clans by name or filter criteria',
				description: 'Search all clans by name or filter the results using various criteria',
				routing: {
					request: {
						method: 'GET',
						url: '/clans',
					},
				},
			},
			*/
			{
				name: 'Capital Raid Seasons',
				value: 'capitalraidseasons',
				action: 'Retrieve clan capital raid seasons',
				description: 'Retrieve the capital raid seasons of a clan',
				routing: {
					request: {
						method: 'GET',
						url: '=/clans/{{ encodeURIComponent($parameter["tag"]) }}/capitalraidseasons',
					},
				},
			},
			{
				name: 'Clan Data',
				value: 'clan',
				action: 'Get clan information',
				description: 'Get information about a clan',
				routing: {
					request: {
						method: 'GET',
						url: '=/clans/{{ encodeURIComponent($parameter["tag"]) }}',
					},
				},
			},
			{
				name: 'Current War',
				value: 'currentwar',
				action: 'Retrieve current clan war',
				description: 'Retrieve information about the current clan war',
				routing: {
					request: {
						method: 'GET',
						url: '=/clans/{{ encodeURIComponent($parameter["tag"]) }}/currentwar',
					},
				},
			},
			{
				name: 'CWL War',
				value: 'cwlwar',
				action: 'Retrieve a clan war league war',
				description: 'Retrieve information about an individual clan war league war',
				routing: {
					request: {
						method: 'GET',
						url: '=/clanwarleagues/wars/{{ encodeURIComponent($parameter["warTag"]) }}',
					},
				},
			},
			{
				name: 'League Group',
				value: 'leaguegroup',
				action: 'Retrieve clan war league group',
				description: 'Retrieve information about the current clan war league group of a clan',
				routing: {
					request: {
						method: 'GET',
						url: '=/clans/{{ encodeURIComponent($parameter["tag"]) }}/currentwar/leaguegroup',
					},
				},
			},
			{
				name: 'Members',
				value: 'members',
				action: 'List clan members',
				description: 'List the members of a clan',
				routing: {
					request: {
						method: 'GET',
						url: '=/clans/{{ encodeURIComponent($parameter["tag"]) }}/members',
					},
				},
			},
			{
				name: 'War Log',
				value: 'warlog',
				action: 'Retrieve clan war log',
				description: 'Retrieve the clan war log',
				routing: {
					request: {
						method: 'GET',
						url: '=/clans/{{ encodeURIComponent($parameter["tag"]) }}/warlog',
					},
				},
			},
		],
		default: 'clan',
	},
	{
		displayName: 'War Tag',
		name: 'warTag',
		type: 'string',
		required: true,
		default: '',
		placeholder: '#2QQRL0J8L',
		description: 'Tag of an individual clan war league war',
		displayOptions: {
			show: {
				resource: ['clan'],
				operation: ['cwlwar'],
			},
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: ['clan'],
				operation: ['capitalraidseasons', 'members', 'warlog'],
			},
		},
		options: [
			{
				displayName: 'After',
				name: 'after',
				type: 'string',
				default: '',
				description: 'Pagination cursor: return items after this marker. Cannot be combined with Before.',
				routing: {
					send: { type: 'query', property: 'after' },
				},
			},
			{
				displayName: 'Before',
				name: 'before',
				type: 'string',
				default: '',
				description: 'Pagination cursor: return items before this marker. Cannot be combined with After.',
				routing: {
					send: { type: 'query', property: 'before' },
				},
			},
			{
				displayName: 'Limit',
				name: 'limit',
				type: 'number',
				typeOptions: { minValue: 1 },
				default: 50,
				description: 'Max number of results to return',
				routing: {
					send: { type: 'query', property: 'limit' },
				},
			},
		],
	},
];