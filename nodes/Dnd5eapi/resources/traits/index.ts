import type { INodeProperties } from 'n8n-workflow';

export const traitsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Traits"
					]
				}
			},
			"options": [
				{
					"name": "GET API Traits",
					"value": "GET API Traits",
					"action": "Get a trait by index.",
					"description": "Get a trait by index.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/traits/{{$parameter[\"index\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/traits/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Traits"
					],
					"operation": [
						"GET API Traits"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the `Trait` to get.",
			"default": "trance",
			"type": "options",
			"options": [
				{
					"name": "Artificers Lore",
					"value": "artificers-lore"
				},
				{
					"name": "Brave",
					"value": "brave"
				},
				{
					"name": "Breath Weapon",
					"value": "breath-weapon"
				},
				{
					"name": "Damage Resistance",
					"value": "damage-resistance"
				},
				{
					"name": "Darkvision",
					"value": "darkvision"
				},
				{
					"name": "Draconic Ancestry",
					"value": "draconic-ancestry"
				},
				{
					"name": "Draconic Ancestry Black",
					"value": "draconic-ancestry-black"
				},
				{
					"name": "Draconic Ancestry Blue",
					"value": "draconic-ancestry-blue"
				},
				{
					"name": "Draconic Ancestry Brass",
					"value": "draconic-ancestry-brass"
				},
				{
					"name": "Draconic Ancestry Bronze",
					"value": "draconic-ancestry-bronze"
				},
				{
					"name": "Draconic Ancestry Copper",
					"value": "draconic-ancestry-copper"
				},
				{
					"name": "Draconic Ancestry Gold",
					"value": "draconic-ancestry-gold"
				},
				{
					"name": "Draconic Ancestry Green",
					"value": "draconic-ancestry-green"
				},
				{
					"name": "Draconic Ancestry Red",
					"value": "draconic-ancestry-red"
				},
				{
					"name": "Draconic Ancestry Silver",
					"value": "draconic-ancestry-silver"
				},
				{
					"name": "Draconic Ancestry White",
					"value": "draconic-ancestry-white"
				},
				{
					"name": "Dwarven Combat Training",
					"value": "dwarven-combat-training"
				},
				{
					"name": "Dwarven Resilience",
					"value": "dwarven-resilience"
				},
				{
					"name": "Dwarven Toughness",
					"value": "dwarven-toughness"
				},
				{
					"name": "Elf Weapon Training",
					"value": "elf-weapon-training"
				},
				{
					"name": "Extra Language",
					"value": "extra-language"
				},
				{
					"name": "Fey Ancestry",
					"value": "fey-ancestry"
				},
				{
					"name": "Gnome Cunning",
					"value": "gnome-cunning"
				},
				{
					"name": "Halfling Nimbleness",
					"value": "halfling-nimbleness"
				},
				{
					"name": "Hellish Resistance",
					"value": "hellish-resistance"
				},
				{
					"name": "High Elf Cantrip",
					"value": "high-elf-cantrip"
				},
				{
					"name": "Infernal Legacy",
					"value": "infernal-legacy"
				},
				{
					"name": "Keen Senses",
					"value": "keen-senses"
				},
				{
					"name": "Lucky",
					"value": "lucky"
				},
				{
					"name": "Menacing",
					"value": "menacing"
				},
				{
					"name": "Naturally Stealthy",
					"value": "naturally-stealthy"
				},
				{
					"name": "Relentless Endurance",
					"value": "relentless-endurance"
				},
				{
					"name": "Savage Attacks",
					"value": "savage-attacks"
				},
				{
					"name": "Skill Versatility",
					"value": "skill-versatility"
				},
				{
					"name": "Stonecunning",
					"value": "stonecunning"
				},
				{
					"name": "Tinker",
					"value": "tinker"
				},
				{
					"name": "Tool Proficiency",
					"value": "tool-proficiency"
				},
				{
					"name": "Trance",
					"value": "trance"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Traits"
					],
					"operation": [
						"GET API Traits"
					]
				}
			}
		},
];
