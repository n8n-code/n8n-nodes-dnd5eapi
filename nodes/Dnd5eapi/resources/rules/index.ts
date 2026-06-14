import type { INodeProperties } from 'n8n-workflow';

export const rulesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Rules"
					]
				}
			},
			"options": [
				{
					"name": "GET API Rule Sections",
					"value": "GET API Rule Sections",
					"action": "Get a rule section by index.",
					"description": "Rule sections represent a sub-heading and text that can be found underneath a rule heading in the SRD.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/rule-sections/{{$parameter[\"index\"]}}"
						}
					}
				},
				{
					"name": "GET API Rules",
					"value": "GET API Rules",
					"action": "Get a rule by index.",
					"description": "# Rule \n\nRules are pages in the SRD that document the mechanics of Dungeons and Dragons. \nRules have descriptions which is the text directly underneath the rule heading \nin the SRD. Rules also have subsections for each heading underneath the rule in the SRD.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/rules/{{$parameter[\"index\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/rule-sections/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Rules"
					],
					"operation": [
						"GET API Rule Sections"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the rule section to get.\n",
			"default": "traps",
			"type": "options",
			"options": [
				{
					"name": "Ability Checks",
					"value": "ability-checks"
				},
				{
					"name": "Ability Scores And Modifiers",
					"value": "ability-scores-and-modifiers"
				},
				{
					"name": "Actions In Combat",
					"value": "actions-in-combat"
				},
				{
					"name": "Advantage And Disadvantage",
					"value": "advantage-and-disadvantage"
				},
				{
					"name": "Between Adventures",
					"value": "between-adventures"
				},
				{
					"name": "Casting A Spell",
					"value": "casting-a-spell"
				},
				{
					"name": "Cover",
					"value": "cover"
				},
				{
					"name": "Damage And Healing",
					"value": "damage-and-healing"
				},
				{
					"name": "Diseases",
					"value": "diseases"
				},
				{
					"name": "Fantasy Historical Pantheons",
					"value": "fantasy-historical-pantheons"
				},
				{
					"name": "Madness",
					"value": "madness"
				},
				{
					"name": "Making An Attack",
					"value": "making-an-attack"
				},
				{
					"name": "Mounted Combat",
					"value": "mounted-combat"
				},
				{
					"name": "Movement",
					"value": "movement"
				},
				{
					"name": "Movement And Position",
					"value": "movement-and-position"
				},
				{
					"name": "Objects",
					"value": "objects"
				},
				{
					"name": "Poisons",
					"value": "poisons"
				},
				{
					"name": "Proficiency Bonus",
					"value": "proficiency-bonus"
				},
				{
					"name": "Resting",
					"value": "resting"
				},
				{
					"name": "Saving Throws",
					"value": "saving-throws"
				},
				{
					"name": "Sentient Magic Items",
					"value": "sentient-magic-items"
				},
				{
					"name": "Standard Exchange Rates",
					"value": "standard-exchange-rates"
				},
				{
					"name": "The Environment",
					"value": "the-environment"
				},
				{
					"name": "The Order Of Combat",
					"value": "the-order-of-combat"
				},
				{
					"name": "The Planes Of Existence",
					"value": "the-planes-of-existence"
				},
				{
					"name": "Time",
					"value": "time"
				},
				{
					"name": "Traps",
					"value": "traps"
				},
				{
					"name": "Underwater Combat",
					"value": "underwater-combat"
				},
				{
					"name": "Using Each Ability",
					"value": "using-each-ability"
				},
				{
					"name": "What Is A Spell",
					"value": "what-is-a-spell"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Rules"
					],
					"operation": [
						"GET API Rule Sections"
					]
				}
			}
		},
		{
			"displayName": "GET /api/rules/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Rules"
					],
					"operation": [
						"GET API Rules"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the rule to get.\n",
			"default": "adventuring",
			"type": "options",
			"options": [
				{
					"name": "Adventuring",
					"value": "adventuring"
				},
				{
					"name": "Appendix",
					"value": "appendix"
				},
				{
					"name": "Combat",
					"value": "combat"
				},
				{
					"name": "Equipment",
					"value": "equipment"
				},
				{
					"name": "Spellcasting",
					"value": "spellcasting"
				},
				{
					"name": "Using Ability Scores",
					"value": "using-ability-scores"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Rules"
					],
					"operation": [
						"GET API Rules"
					]
				}
			}
		},
];
