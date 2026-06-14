import type { INodeProperties } from 'n8n-workflow';

export const featuresDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Features"
					]
				}
			},
			"options": [
				{
					"name": "GET API Features",
					"value": "GET API Features",
					"action": "Get a feature by index.",
					"description": "# Feature \n\nWhen you gain a new level in a class, you get its features for that level. \nYou don’t, however, receive the class’s starting Equipment, and a few \nfeatures have additional rules when you’re multiclassing: Channel Divinity, \nExtra Attack, Unarmored Defense, and Spellcasting.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/features/{{$parameter[\"index\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/features/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Features"
					],
					"operation": [
						"GET API Features"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the feature to get.\n\nAvailable values can be found in the [`ResourceList`](#get-/api/-endpoint-) for `features`.\n",
			"default": "action-surge-1-use",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Features"
					],
					"operation": [
						"GET API Features"
					]
				}
			}
		},
];
