import type { INodeProperties } from 'n8n-workflow';

export const equipmentDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Equipment"
					]
				}
			},
			"options": [
				{
					"name": "GET API Equipment Categories",
					"value": "GET API Equipment Categories",
					"action": "Get an equipment category by index.",
					"description": "These are the categories that various equipment fall under.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/equipment-categories/{{$parameter[\"index\"]}}"
						}
					}
				},
				{
					"name": "GET API Equipment",
					"value": "GET API Equipment",
					"action": "Get an equipment item by index.",
					"description": "# Equipment\n\nOpportunities abound to find treasure, equipment, weapons, armor, and more \nin the dungeons you explore. Normally, you can sell your treasures and \ntrinkets when you return to a town or other settlement, provided that you \ncan find buyers and merchants interested in your loot.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/equipment/{{$parameter[\"index\"]}}"
						}
					}
				},
				{
					"name": "GET API Magic Items",
					"value": "GET API Magic Items",
					"action": "Get a magic item by index.",
					"description": "These are the various magic items you can find in the game.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/magic-items/{{$parameter[\"index\"]}}"
						}
					}
				},
				{
					"name": "GET API Weapon Properties",
					"value": "GET API Weapon Properties",
					"action": "Get a weapon property by index.",
					"description": "Get a weapon property by index.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/weapon-properties/{{$parameter[\"index\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/equipment-categories/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Equipment"
					],
					"operation": [
						"GET API Equipment Categories"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the equipment category score to get.\n\nAvailable values can be found in the resource list for this endpoint.\n",
			"default": "waterborne-vehicles",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Equipment"
					],
					"operation": [
						"GET API Equipment Categories"
					]
				}
			}
		},
		{
			"displayName": "GET /api/equipment/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Equipment"
					],
					"operation": [
						"GET API Equipment"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the equipment to get.\n\nAvailable values can be found in the [`ResourceList`](#get-/api/-endpoint-) for `equipment`.\n",
			"default": "club",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Equipment"
					],
					"operation": [
						"GET API Equipment"
					]
				}
			}
		},
		{
			"displayName": "GET /api/magic-items/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Equipment"
					],
					"operation": [
						"GET API Magic Items"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the magic item to get.\n\nAvailable values can be found in the resource list for this endpoint.\n",
			"default": "adamantine-armor",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Equipment"
					],
					"operation": [
						"GET API Magic Items"
					]
				}
			}
		},
		{
			"displayName": "GET /api/weapon-properties/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Equipment"
					],
					"operation": [
						"GET API Weapon Properties"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the weapon property to get.\n",
			"default": "ammunition",
			"type": "options",
			"options": [
				{
					"name": "Ammunition",
					"value": "ammunition"
				},
				{
					"name": "Finesse",
					"value": "finesse"
				},
				{
					"name": "Heavy",
					"value": "heavy"
				},
				{
					"name": "Light",
					"value": "light"
				},
				{
					"name": "Loading",
					"value": "loading"
				},
				{
					"name": "Monk",
					"value": "monk"
				},
				{
					"name": "Reach",
					"value": "reach"
				},
				{
					"name": "Special",
					"value": "special"
				},
				{
					"name": "Thrown",
					"value": "thrown"
				},
				{
					"name": "Two Handed",
					"value": "two-handed"
				},
				{
					"name": "Versatile",
					"value": "versatile"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Equipment"
					],
					"operation": [
						"GET API Weapon Properties"
					]
				}
			}
		},
];
