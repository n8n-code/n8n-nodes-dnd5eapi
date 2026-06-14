import type { INodeProperties } from 'n8n-workflow';

export const racesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Races"
					]
				}
			},
			"options": [
				{
					"name": "GET API Races",
					"value": "GET API Races",
					"action": "Get a race by index.",
					"description": "Each race grants your character ability and skill bonuses as well as racial traits.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/races/{{$parameter[\"index\"]}}"
						}
					}
				},
				{
					"name": "GET API Races Proficiencies",
					"value": "GET API Races Proficiencies",
					"action": "Get proficiencies available for a race.",
					"description": "Get proficiencies available for a race.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/races/{{$parameter[\"index\"]}}/proficiencies"
						}
					}
				},
				{
					"name": "GET API Races Subraces",
					"value": "GET API Races Subraces",
					"action": "Get subraces available for a race.",
					"description": "Get subraces available for a race.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/races/{{$parameter[\"index\"]}}/subraces"
						}
					}
				},
				{
					"name": "GET API Races Traits",
					"value": "GET API Races Traits",
					"action": "Get traits available for a race.",
					"description": "Get traits available for a race.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/races/{{$parameter[\"index\"]}}/traits"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/races/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Races"
					],
					"operation": [
						"GET API Races"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the race to get.\n",
			"default": "elf",
			"type": "options",
			"options": [
				{
					"name": "Dragonborn",
					"value": "dragonborn"
				},
				{
					"name": "Dwarf",
					"value": "dwarf"
				},
				{
					"name": "Elf",
					"value": "elf"
				},
				{
					"name": "Gnome",
					"value": "gnome"
				},
				{
					"name": "Half Elf",
					"value": "half-elf"
				},
				{
					"name": "Half Orc",
					"value": "half-orc"
				},
				{
					"name": "Halfling",
					"value": "halfling"
				},
				{
					"name": "Human",
					"value": "human"
				},
				{
					"name": "Tiefling",
					"value": "tiefling"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Races"
					],
					"operation": [
						"GET API Races"
					]
				}
			}
		},
		{
			"displayName": "GET /api/races/{index}/proficiencies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Races"
					],
					"operation": [
						"GET API Races Proficiencies"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the race to get.\n",
			"default": "elf",
			"type": "options",
			"options": [
				{
					"name": "Dragonborn",
					"value": "dragonborn"
				},
				{
					"name": "Dwarf",
					"value": "dwarf"
				},
				{
					"name": "Elf",
					"value": "elf"
				},
				{
					"name": "Gnome",
					"value": "gnome"
				},
				{
					"name": "Half Elf",
					"value": "half-elf"
				},
				{
					"name": "Half Orc",
					"value": "half-orc"
				},
				{
					"name": "Halfling",
					"value": "halfling"
				},
				{
					"name": "Human",
					"value": "human"
				},
				{
					"name": "Tiefling",
					"value": "tiefling"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Races"
					],
					"operation": [
						"GET API Races Proficiencies"
					]
				}
			}
		},
		{
			"displayName": "GET /api/races/{index}/subraces",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Races"
					],
					"operation": [
						"GET API Races Subraces"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the race to get.\n",
			"default": "elf",
			"type": "options",
			"options": [
				{
					"name": "Dragonborn",
					"value": "dragonborn"
				},
				{
					"name": "Dwarf",
					"value": "dwarf"
				},
				{
					"name": "Elf",
					"value": "elf"
				},
				{
					"name": "Gnome",
					"value": "gnome"
				},
				{
					"name": "Half Elf",
					"value": "half-elf"
				},
				{
					"name": "Half Orc",
					"value": "half-orc"
				},
				{
					"name": "Halfling",
					"value": "halfling"
				},
				{
					"name": "Human",
					"value": "human"
				},
				{
					"name": "Tiefling",
					"value": "tiefling"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Races"
					],
					"operation": [
						"GET API Races Subraces"
					]
				}
			}
		},
		{
			"displayName": "GET /api/races/{index}/traits",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Races"
					],
					"operation": [
						"GET API Races Traits"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the race to get.\n",
			"default": "elf",
			"type": "options",
			"options": [
				{
					"name": "Dragonborn",
					"value": "dragonborn"
				},
				{
					"name": "Dwarf",
					"value": "dwarf"
				},
				{
					"name": "Elf",
					"value": "elf"
				},
				{
					"name": "Gnome",
					"value": "gnome"
				},
				{
					"name": "Half Elf",
					"value": "half-elf"
				},
				{
					"name": "Half Orc",
					"value": "half-orc"
				},
				{
					"name": "Halfling",
					"value": "halfling"
				},
				{
					"name": "Human",
					"value": "human"
				},
				{
					"name": "Tiefling",
					"value": "tiefling"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Races"
					],
					"operation": [
						"GET API Races Traits"
					]
				}
			}
		},
];
