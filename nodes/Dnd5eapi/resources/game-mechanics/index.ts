import type { INodeProperties } from 'n8n-workflow';

export const gameMechanicsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Game Mechanics"
					]
				}
			},
			"options": [
				{
					"name": "GET API Conditions",
					"value": "GET API Conditions",
					"action": "Get a condition by index.",
					"description": "# Condition\n\nA condition alters a creature’s capabilities in a variety of ways and can \narise as a result of a spell, a class feature, a monster’s attack, or other \neffect. Most conditions, such as blinded, are impairments, but a few, such \nas invisible, can be advantageous.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/conditions/{{$parameter[\"index\"]}}"
						}
					}
				},
				{
					"name": "GET API Damage Types",
					"value": "GET API Damage Types",
					"action": "Get a damage type by index.",
					"description": "# Damage type\n\nDifferent attacks, damaging spells, and other harmful effects deal different \ntypes of damage. Damage types have no rules of their own, but other rules, \nsuch as damage resistance, rely on the types.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/damage-types/{{$parameter[\"index\"]}}"
						}
					}
				},
				{
					"name": "GET API Magic Schools",
					"value": "GET API Magic Schools",
					"action": "Get a magic school by index.",
					"description": "# Magic School\n\nAcademies of magic group spells into eight categories called schools of \nmagic. Scholars, particularly wizards, apply these categories to all spells, \nbelieving that all magic functions in essentially the same way, whether it \nderives from rigorous study or is bestowed by a deity.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/magic-schools/{{$parameter[\"index\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/conditions/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Game Mechanics"
					],
					"operation": [
						"GET API Conditions"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the condition to get.\n",
			"default": "blinded",
			"type": "options",
			"options": [
				{
					"name": "Blinded",
					"value": "blinded"
				},
				{
					"name": "Charmed",
					"value": "charmed"
				},
				{
					"name": "Deafened",
					"value": "deafened"
				},
				{
					"name": "Exhaustion",
					"value": "exhaustion"
				},
				{
					"name": "Frightened",
					"value": "frightened"
				},
				{
					"name": "Grappled",
					"value": "grappled"
				},
				{
					"name": "Incapacitated",
					"value": "incapacitated"
				},
				{
					"name": "Invisible",
					"value": "invisible"
				},
				{
					"name": "Paralyzed",
					"value": "paralyzed"
				},
				{
					"name": "Petrified",
					"value": "petrified"
				},
				{
					"name": "Poisoned",
					"value": "poisoned"
				},
				{
					"name": "Prone",
					"value": "prone"
				},
				{
					"name": "Restrained",
					"value": "restrained"
				},
				{
					"name": "Stunned",
					"value": "stunned"
				},
				{
					"name": "Unconscious",
					"value": "unconscious"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Game Mechanics"
					],
					"operation": [
						"GET API Conditions"
					]
				}
			}
		},
		{
			"displayName": "GET /api/damage-types/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Game Mechanics"
					],
					"operation": [
						"GET API Damage Types"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the damage type to get.\n",
			"default": "acid",
			"type": "options",
			"options": [
				{
					"name": "Acid",
					"value": "acid"
				},
				{
					"name": "Bludgeoning",
					"value": "bludgeoning"
				},
				{
					"name": "Cold",
					"value": "cold"
				},
				{
					"name": "Fire",
					"value": "fire"
				},
				{
					"name": "Force",
					"value": "force"
				},
				{
					"name": "Lightning",
					"value": "lightning"
				},
				{
					"name": "Necrotic",
					"value": "necrotic"
				},
				{
					"name": "Piercing",
					"value": "piercing"
				},
				{
					"name": "Poison",
					"value": "poison"
				},
				{
					"name": "Psychic",
					"value": "psychic"
				},
				{
					"name": "Radiant",
					"value": "radiant"
				},
				{
					"name": "Slashing",
					"value": "slashing"
				},
				{
					"name": "Thunder",
					"value": "thunder"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Game Mechanics"
					],
					"operation": [
						"GET API Damage Types"
					]
				}
			}
		},
		{
			"displayName": "GET /api/magic-schools/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Game Mechanics"
					],
					"operation": [
						"GET API Magic Schools"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the magic school to get.\n",
			"default": "abjuration",
			"type": "options",
			"options": [
				{
					"name": "Abjuration",
					"value": "abjuration"
				},
				{
					"name": "Conjuration",
					"value": "conjuration"
				},
				{
					"name": "Divination",
					"value": "divination"
				},
				{
					"name": "Enchantment",
					"value": "enchantment"
				},
				{
					"name": "Evocation",
					"value": "evocation"
				},
				{
					"name": "Illusion",
					"value": "illusion"
				},
				{
					"name": "Necromancy",
					"value": "necromancy"
				},
				{
					"name": "Transmutation",
					"value": "transmutation"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Game Mechanics"
					],
					"operation": [
						"GET API Magic Schools"
					]
				}
			}
		},
];
