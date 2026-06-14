import type { INodeProperties } from 'n8n-workflow';

export const monstersDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Monsters"
					]
				}
			},
			"options": [
				{
					"name": "GET API Monsters",
					"value": "GET API Monsters",
					"action": "Get list of monsters with optional filtering",
					"description": "Get list of monsters with optional filtering",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/monsters"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/monsters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Monsters"
					],
					"operation": [
						"GET API Monsters"
					]
				}
			}
		},
		{
			"displayName": "Challenge Rating",
			"name": "challenge_rating",
			"description": "The challenge rating or ratings to filter on.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "challenge_rating",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Monsters"
					],
					"operation": [
						"GET API Monsters"
					]
				}
			}
		},
];
