import type { INodeProperties } from 'n8n-workflow';

export const subclassesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Subclasses"
					]
				}
			},
			"options": [
				{
					"name": "GET API Subclasses",
					"value": "GET API Subclasses",
					"action": "Get a subclass by index.",
					"description": "Subclasses reflect the different paths a class may take as levels are gained.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/subclasses/{{$parameter[\"index\"]}}"
						}
					}
				},
				{
					"name": "GET API Subclasses Features",
					"value": "GET API Subclasses Features",
					"action": "Get features available for a subclass.",
					"description": "Get features available for a subclass.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/subclasses/{{$parameter[\"index\"]}}/features"
						}
					}
				},
				{
					"name": "GET API Subclasses Levels",
					"value": "GET API Subclasses Levels",
					"action": "Get all level resources for a subclass.",
					"description": "Get all level resources for a subclass.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/subclasses/{{$parameter[\"index\"]}}/levels"
						}
					}
				},
				{
					"name": "GET API Subclasses Levels Features",
					"value": "GET API Subclasses Levels Features",
					"action": "Get features of the requested spell level available to the class.",
					"description": "Get features of the requested spell level available to the class.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/subclasses/{{$parameter[\"index\"]}}/levels/{{$parameter[\"subclass_level\"]}}/features"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/subclasses/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subclasses"
					],
					"operation": [
						"GET API Subclasses"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the subclass to get.\n",
			"default": "fiend",
			"type": "options",
			"options": [
				{
					"name": "Berserker",
					"value": "berserker"
				},
				{
					"name": "Champion",
					"value": "champion"
				},
				{
					"name": "Devotion",
					"value": "devotion"
				},
				{
					"name": "Draconic",
					"value": "draconic"
				},
				{
					"name": "Evocation",
					"value": "evocation"
				},
				{
					"name": "Fiend",
					"value": "fiend"
				},
				{
					"name": "Hunter",
					"value": "hunter"
				},
				{
					"name": "Land",
					"value": "land"
				},
				{
					"name": "Life",
					"value": "life"
				},
				{
					"name": "Lore",
					"value": "lore"
				},
				{
					"name": "Open Hand",
					"value": "open-hand"
				},
				{
					"name": "Thief",
					"value": "thief"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Subclasses"
					],
					"operation": [
						"GET API Subclasses"
					]
				}
			}
		},
		{
			"displayName": "GET /api/subclasses/{index}/features",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subclasses"
					],
					"operation": [
						"GET API Subclasses Features"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the subclass to get.\n",
			"default": "fiend",
			"type": "options",
			"options": [
				{
					"name": "Berserker",
					"value": "berserker"
				},
				{
					"name": "Champion",
					"value": "champion"
				},
				{
					"name": "Devotion",
					"value": "devotion"
				},
				{
					"name": "Draconic",
					"value": "draconic"
				},
				{
					"name": "Evocation",
					"value": "evocation"
				},
				{
					"name": "Fiend",
					"value": "fiend"
				},
				{
					"name": "Hunter",
					"value": "hunter"
				},
				{
					"name": "Land",
					"value": "land"
				},
				{
					"name": "Life",
					"value": "life"
				},
				{
					"name": "Lore",
					"value": "lore"
				},
				{
					"name": "Open Hand",
					"value": "open-hand"
				},
				{
					"name": "Thief",
					"value": "thief"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Subclasses"
					],
					"operation": [
						"GET API Subclasses Features"
					]
				}
			}
		},
		{
			"displayName": "GET /api/subclasses/{index}/levels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subclasses"
					],
					"operation": [
						"GET API Subclasses Levels"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the subclass to get.\n",
			"default": "fiend",
			"type": "options",
			"options": [
				{
					"name": "Berserker",
					"value": "berserker"
				},
				{
					"name": "Champion",
					"value": "champion"
				},
				{
					"name": "Devotion",
					"value": "devotion"
				},
				{
					"name": "Draconic",
					"value": "draconic"
				},
				{
					"name": "Evocation",
					"value": "evocation"
				},
				{
					"name": "Fiend",
					"value": "fiend"
				},
				{
					"name": "Hunter",
					"value": "hunter"
				},
				{
					"name": "Land",
					"value": "land"
				},
				{
					"name": "Life",
					"value": "life"
				},
				{
					"name": "Lore",
					"value": "lore"
				},
				{
					"name": "Open Hand",
					"value": "open-hand"
				},
				{
					"name": "Thief",
					"value": "thief"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Subclasses"
					],
					"operation": [
						"GET API Subclasses Levels"
					]
				}
			}
		},
		{
			"displayName": "GET /api/subclasses/{index}/levels/{subclass_level}/features",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subclasses"
					],
					"operation": [
						"GET API Subclasses Levels Features"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the subclass to get.\n",
			"default": "fiend",
			"type": "options",
			"options": [
				{
					"name": "Berserker",
					"value": "berserker"
				},
				{
					"name": "Champion",
					"value": "champion"
				},
				{
					"name": "Devotion",
					"value": "devotion"
				},
				{
					"name": "Draconic",
					"value": "draconic"
				},
				{
					"name": "Evocation",
					"value": "evocation"
				},
				{
					"name": "Fiend",
					"value": "fiend"
				},
				{
					"name": "Hunter",
					"value": "hunter"
				},
				{
					"name": "Land",
					"value": "land"
				},
				{
					"name": "Life",
					"value": "life"
				},
				{
					"name": "Lore",
					"value": "lore"
				},
				{
					"name": "Open Hand",
					"value": "open-hand"
				},
				{
					"name": "Thief",
					"value": "thief"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Subclasses"
					],
					"operation": [
						"GET API Subclasses Levels Features"
					]
				}
			}
		},
		{
			"displayName": "Subclass Level",
			"name": "subclass_level",
			"required": true,
			"default": 6,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Subclasses"
					],
					"operation": [
						"GET API Subclasses Levels Features"
					]
				}
			}
		},
];
