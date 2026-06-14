import type { INodeProperties } from 'n8n-workflow';

export const classDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Class"
					]
				}
			},
			"options": [
				{
					"name": "GET API Classes",
					"value": "GET API Classes",
					"action": "Get a class by index.",
					"description": "# Class\n\nA character class is a fundamental part of the identity and nature of\ncharacters in the Dungeons & Dragons role-playing game. A character's\ncapabilities, strengths, and weaknesses are largely defined by its class.\nA character's class affects a character's available skills and abilities. [[SRD p8-55](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=8)]\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/classes/{{$parameter[\"index\"]}}"
						}
					}
				},
				{
					"name": "GET API Classes Multi Classing",
					"value": "GET API Classes Multi Classing",
					"action": "Get multiclassing resource for a class.",
					"description": "Get multiclassing resource for a class.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/classes/{{$parameter[\"index\"]}}/multi-classing"
						}
					}
				},
				{
					"name": "GET API Classes Spellcasting",
					"value": "GET API Classes Spellcasting",
					"action": "Get spellcasting info for a class.",
					"description": "Get spellcasting info for a class.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/classes/{{$parameter[\"index\"]}}/spellcasting"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/classes/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Class"
					],
					"operation": [
						"GET API Classes"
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
						"Class"
					],
					"operation": [
						"GET API Classes"
					]
				}
			}
		},
		{
			"displayName": "GET /api/classes/{index}/multi-classing",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Class"
					],
					"operation": [
						"GET API Classes Multi Classing"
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
						"Class"
					],
					"operation": [
						"GET API Classes Multi Classing"
					]
				}
			}
		},
		{
			"displayName": "GET /api/classes/{index}/spellcasting",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Class"
					],
					"operation": [
						"GET API Classes Spellcasting"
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
						"Class"
					],
					"operation": [
						"GET API Classes Spellcasting"
					]
				}
			}
		},
];
