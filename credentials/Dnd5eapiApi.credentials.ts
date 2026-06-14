import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class Dnd5eapiApi implements ICredentialType {
        name = 'N8nDevDnd5eapiApi';

        displayName = 'Dnd5eapi';

        icon: Icon = { light: 'file:../nodes/Dnd5eapi/dnd5eapi.svg', dark: 'file:../nodes/Dnd5eapi/dnd5eapi.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://www.dnd5eapi.co',
                        required: true,
                        placeholder: 'https://www.dnd5eapi.co',
                        description: 'The base URL of your Dnd5eapi server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
