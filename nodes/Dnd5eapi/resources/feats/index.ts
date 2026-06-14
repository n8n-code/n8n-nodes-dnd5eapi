import type { INodeProperties } from 'n8n-workflow';

export const featsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Feats"
					]
				}
			},
			"options": [
				{
					"name": "GET API Feats",
					"value": "GET API Feats",
					"action": "Get a feat by index.",
					"description": "# Feat \n\nA feat is a boon a character can receive at level up instead of an ability score increase.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/feats/{{$parameter[\"index\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/feats/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Feats"
					],
					"operation": [
						"GET API Feats"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the feat to get.\n",
			"default": "grappler",
			"type": "options",
			"options": [
				{
					"name": "Grappler",
					"value": "grappler"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Feats"
					],
					"operation": [
						"GET API Feats"
					]
				}
			}
		},
];
