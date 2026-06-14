import type { INodeProperties } from 'n8n-workflow';

export const subracesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Subraces"
					]
				}
			},
			"options": [
				{
					"name": "GET API Subraces",
					"value": "GET API Subraces",
					"action": "Get a subrace by index.",
					"description": "Subraces reflect the different varieties of a certain parent race.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/subraces/{{$parameter[\"index\"]}}"
						}
					}
				},
				{
					"name": "GET API Subraces Proficiencies",
					"value": "GET API Subraces Proficiencies",
					"action": "Get proficiences available for a subrace.",
					"description": "Get proficiences available for a subrace.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/subraces/{{$parameter[\"index\"]}}/proficiencies"
						}
					}
				},
				{
					"name": "GET API Subraces Traits",
					"value": "GET API Subraces Traits",
					"action": "Get traits available for a subrace.",
					"description": "Get traits available for a subrace.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/subraces/{{$parameter[\"index\"]}}/traits"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/subraces/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subraces"
					],
					"operation": [
						"GET API Subraces"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the subrace to get.\n",
			"default": "hill-dwarf",
			"type": "options",
			"options": [
				{
					"name": "High Elf",
					"value": "high-elf"
				},
				{
					"name": "Hill Dwarf",
					"value": "hill-dwarf"
				},
				{
					"name": "Lightfoot Halfling",
					"value": "lightfoot-halfling"
				},
				{
					"name": "Rock Gnome",
					"value": "rock-gnome"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Subraces"
					],
					"operation": [
						"GET API Subraces"
					]
				}
			}
		},
		{
			"displayName": "GET /api/subraces/{index}/proficiencies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subraces"
					],
					"operation": [
						"GET API Subraces Proficiencies"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the subrace to get.\n",
			"default": "hill-dwarf",
			"type": "options",
			"options": [
				{
					"name": "High Elf",
					"value": "high-elf"
				},
				{
					"name": "Hill Dwarf",
					"value": "hill-dwarf"
				},
				{
					"name": "Lightfoot Halfling",
					"value": "lightfoot-halfling"
				},
				{
					"name": "Rock Gnome",
					"value": "rock-gnome"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Subraces"
					],
					"operation": [
						"GET API Subraces Proficiencies"
					]
				}
			}
		},
		{
			"displayName": "GET /api/subraces/{index}/traits",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subraces"
					],
					"operation": [
						"GET API Subraces Traits"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the subrace to get.\n",
			"default": "hill-dwarf",
			"type": "options",
			"options": [
				{
					"name": "High Elf",
					"value": "high-elf"
				},
				{
					"name": "Hill Dwarf",
					"value": "hill-dwarf"
				},
				{
					"name": "Lightfoot Halfling",
					"value": "lightfoot-halfling"
				},
				{
					"name": "Rock Gnome",
					"value": "rock-gnome"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Subraces"
					],
					"operation": [
						"GET API Subraces Traits"
					]
				}
			}
		},
];
