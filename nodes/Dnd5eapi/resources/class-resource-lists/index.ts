import type { INodeProperties } from 'n8n-workflow';

export const classResourceListsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Class Resource Lists"
					]
				}
			},
			"options": [
				{
					"name": "GET API Classes Features",
					"value": "GET API Classes Features",
					"action": "Get features available for a class.",
					"description": "Get features available for a class.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/classes/{{$parameter[\"index\"]}}/features"
						}
					}
				},
				{
					"name": "GET API Classes Proficiencies",
					"value": "GET API Classes Proficiencies",
					"action": "Get proficiencies available for a class.",
					"description": "Get proficiencies available for a class.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/classes/{{$parameter[\"index\"]}}/proficiencies"
						}
					}
				},
				{
					"name": "GET API Classes Spells",
					"value": "GET API Classes Spells",
					"action": "Get spells available for a class.",
					"description": "Get spells available for a class.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/classes/{{$parameter[\"index\"]}}/spells"
						}
					}
				},
				{
					"name": "GET API Classes Subclasses",
					"value": "GET API Classes Subclasses",
					"action": "Get subclasses available for a class.",
					"description": "Get subclasses available for a class.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/classes/{{$parameter[\"index\"]}}/subclasses"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/classes/{index}/features",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Class Resource Lists"
					],
					"operation": [
						"GET API Classes Features"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the class to get.\n",
			"default": "paladin",
			"type": "options",
			"options": [
				{
					"name": "Barbarian",
					"value": "barbarian"
				},
				{
					"name": "Bard",
					"value": "bard"
				},
				{
					"name": "Cleric",
					"value": "cleric"
				},
				{
					"name": "Druid",
					"value": "druid"
				},
				{
					"name": "Fighter",
					"value": "fighter"
				},
				{
					"name": "Monk",
					"value": "monk"
				},
				{
					"name": "Paladin",
					"value": "paladin"
				},
				{
					"name": "Ranger",
					"value": "ranger"
				},
				{
					"name": "Rogue",
					"value": "rogue"
				},
				{
					"name": "Sorcerer",
					"value": "sorcerer"
				},
				{
					"name": "Warlock",
					"value": "warlock"
				},
				{
					"name": "Wizard",
					"value": "wizard"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Class Resource Lists"
					],
					"operation": [
						"GET API Classes Features"
					]
				}
			}
		},
		{
			"displayName": "GET /api/classes/{index}/proficiencies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Class Resource Lists"
					],
					"operation": [
						"GET API Classes Proficiencies"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the class to get.\n",
			"default": "paladin",
			"type": "options",
			"options": [
				{
					"name": "Barbarian",
					"value": "barbarian"
				},
				{
					"name": "Bard",
					"value": "bard"
				},
				{
					"name": "Cleric",
					"value": "cleric"
				},
				{
					"name": "Druid",
					"value": "druid"
				},
				{
					"name": "Fighter",
					"value": "fighter"
				},
				{
					"name": "Monk",
					"value": "monk"
				},
				{
					"name": "Paladin",
					"value": "paladin"
				},
				{
					"name": "Ranger",
					"value": "ranger"
				},
				{
					"name": "Rogue",
					"value": "rogue"
				},
				{
					"name": "Sorcerer",
					"value": "sorcerer"
				},
				{
					"name": "Warlock",
					"value": "warlock"
				},
				{
					"name": "Wizard",
					"value": "wizard"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Class Resource Lists"
					],
					"operation": [
						"GET API Classes Proficiencies"
					]
				}
			}
		},
		{
			"displayName": "GET /api/classes/{index}/spells",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Class Resource Lists"
					],
					"operation": [
						"GET API Classes Spells"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the class to get.\n",
			"default": "paladin",
			"type": "options",
			"options": [
				{
					"name": "Barbarian",
					"value": "barbarian"
				},
				{
					"name": "Bard",
					"value": "bard"
				},
				{
					"name": "Cleric",
					"value": "cleric"
				},
				{
					"name": "Druid",
					"value": "druid"
				},
				{
					"name": "Fighter",
					"value": "fighter"
				},
				{
					"name": "Monk",
					"value": "monk"
				},
				{
					"name": "Paladin",
					"value": "paladin"
				},
				{
					"name": "Ranger",
					"value": "ranger"
				},
				{
					"name": "Rogue",
					"value": "rogue"
				},
				{
					"name": "Sorcerer",
					"value": "sorcerer"
				},
				{
					"name": "Warlock",
					"value": "warlock"
				},
				{
					"name": "Wizard",
					"value": "wizard"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Class Resource Lists"
					],
					"operation": [
						"GET API Classes Spells"
					]
				}
			}
		},
		{
			"displayName": "GET /api/classes/{index}/subclasses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Class Resource Lists"
					],
					"operation": [
						"GET API Classes Subclasses"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the class to get.\n",
			"default": "paladin",
			"type": "options",
			"options": [
				{
					"name": "Barbarian",
					"value": "barbarian"
				},
				{
					"name": "Bard",
					"value": "bard"
				},
				{
					"name": "Cleric",
					"value": "cleric"
				},
				{
					"name": "Druid",
					"value": "druid"
				},
				{
					"name": "Fighter",
					"value": "fighter"
				},
				{
					"name": "Monk",
					"value": "monk"
				},
				{
					"name": "Paladin",
					"value": "paladin"
				},
				{
					"name": "Ranger",
					"value": "ranger"
				},
				{
					"name": "Rogue",
					"value": "rogue"
				},
				{
					"name": "Sorcerer",
					"value": "sorcerer"
				},
				{
					"name": "Warlock",
					"value": "warlock"
				},
				{
					"name": "Wizard",
					"value": "wizard"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Class Resource Lists"
					],
					"operation": [
						"GET API Classes Subclasses"
					]
				}
			}
		},
];
