import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

// eslint-disable-next-line @n8n/community-nodes/icon-validation, @n8n/community-nodes/cred-class-field-icon-missing
export class SupercellApi implements ICredentialType {
	name = 'supercellApi';

	displayName = 'Supercell API';

	// Link to your community node's README
	documentationUrl = 'https://github.com/org/-supercell?tab=readme-ov-file#credentials';
	

	properties: INodeProperties[] = [
		{
			displayName: 'Access Token',
			name: 'accessToken',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.accessToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.clashofclans.com/v1',
			url: '/v1/user',
		},
	};


}
