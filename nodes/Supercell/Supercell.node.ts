import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { playerDescription } from './resources/player';
import { clanDescription } from './resources/clan';

export class Supercell implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Supercell',
		name: 'supercell',
		icon: { light: 'file:supercell.svg', dark: 'file:supercell.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with the Supercell API',
		defaults: {
			name: 'Supercell',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'supercellApi', required: true }],
		requestDefaults: {
			baseURL: 'https://api.clashofclans.com/v1',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Player',
						value: 'player',
					},
					{
						name: 'Clan',
						value: 'clan',
					},
				],
				default: 'clan',
			},
			{
				displayName: 'Tag',
				name: 'tag',
				type: 'string',
				required: true,
				default: '',
				placeholder: '#9U2PL2JP'
			},
			...playerDescription,
			...clanDescription,
		],
	};
}
