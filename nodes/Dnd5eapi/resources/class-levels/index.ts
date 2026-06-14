import type { INodeProperties } from 'n8n-workflow';

export const classLevelsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Class Levels"
					]
				}
			},
			"options": [
				{
					"name": "GET API Classes Levels",
					"value": "GET API Classes Levels",
					"action": "Get all level resources for a class.",
					"description": "Get all level resources for a class.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/classes/{{$parameter[\"index\"]}}/levels"
						}
					}
				},
				{
					"name": "GET API Classes Levels Features",
					"value": "GET API Classes Levels Features",
					"action": "Get features available to a class at the requested level.",
					"description": "Get features available to a class at the requested level.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/classes/{{$parameter[\"index\"]}}/levels/{{$parameter[\"class_level\"]}}/features"
						}
					}
				},
				{
					"name": "GET API Classes Levels Spells",
					"value": "GET API Classes Levels Spells",
					"action": "Get spells of the requested level available to the class.",
					"description": "Get spells of the requested level available to the class.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/classes/{{$parameter[\"index\"]}}/levels/{{$parameter[\"spell_level\"]}}/spells"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/classes/{index}/levels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Class Levels"
					],
					"operation": [
						"GET API Classes Levels"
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
						"Class Levels"
					],
					"operation": [
						"GET API Classes Levels"
					]
				}
			}
		},
		{
			"displayName": "Subclass",
			"name": "subclass",
			"description": "Adds subclasses for class to the response",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "subclass",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Class Levels"
					],
					"operation": [
						"GET API Classes Levels"
					]
				}
			}
		},
		{
			"displayName": "GET /api/classes/{index}/levels/{class_level}/features",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Class Levels"
					],
					"operation": [
						"GET API Classes Levels Features"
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
						"Class Levels"
					],
					"operation": [
						"GET API Classes Levels Features"
					]
				}
			}
		},
		{
			"displayName": "Class Level",
			"name": "class_level",
			"required": true,
			"default": 3,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Class Levels"
					],
					"operation": [
						"GET API Classes Levels Features"
					]
				}
			}
		},
		{
			"displayName": "GET /api/classes/{index}/levels/{spell_level}/spells",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Class Levels"
					],
					"operation": [
						"GET API Classes Levels Spells"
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
						"Class Levels"
					],
					"operation": [
						"GET API Classes Levels Spells"
					]
				}
			}
		},
		{
			"displayName": "Spell Level",
			"name": "spell_level",
			"required": true,
			"default": 4,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Class Levels"
					],
					"operation": [
						"GET API Classes Levels Spells"
					]
				}
			}
		},
];
