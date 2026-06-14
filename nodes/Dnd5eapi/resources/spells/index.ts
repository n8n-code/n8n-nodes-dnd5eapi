import type { INodeProperties } from 'n8n-workflow';

export const spellsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Spells"
					]
				}
			},
			"options": [
				{
					"name": "GET API Spells",
					"value": "GET API Spells",
					"action": "Get list of spells with optional filtering.",
					"description": "Get list of spells with optional filtering.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/spells"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/spells",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Spells"
					],
					"operation": [
						"GET API Spells"
					]
				}
			}
		},
		{
			"displayName": "Level",
			"name": "level",
			"description": "The level or levels to filter on.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "level",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Spells"
					],
					"operation": [
						"GET API Spells"
					]
				}
			}
		},
		{
			"displayName": "School",
			"name": "school",
			"description": "The magic school or schools to filter on.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "school",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Spells"
					],
					"operation": [
						"GET API Spells"
					]
				}
			}
		},
];
