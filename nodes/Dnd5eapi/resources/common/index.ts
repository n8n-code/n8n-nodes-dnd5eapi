import type { INodeProperties } from 'n8n-workflow';

export const commonDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Common"
					]
				}
			},
			"options": [
				{
					"name": "GET API",
					"value": "GET API",
					"action": "Get all resource URLs.",
					"description": "Making a request to the API's base URL returns an object containing available endpoints.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Common"
					],
					"operation": [
						"GET API"
					]
				}
			}
		},
];
