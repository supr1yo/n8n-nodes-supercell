import type { INodeProperties } from 'n8n-workflow';
import { companyGetManyDescription } from './getAll';

const showOnlyForCompanies = {
	resource: ['clan'],
};

export const clanDescription: INodeProperties[] = [
	{
		displayName: 'Clan',
		name: 'clan',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForCompanies,
		},
		options: [
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get companies',
				description: 'Get companies',
				routing: {
					request: {
						method: 'GET',
						url: '/companies',
					},
				},
			},
		],
		default: 'getAll',
	},
	...companyGetManyDescription,
];
