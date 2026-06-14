import type { INodeProperties } from 'n8n-workflow';

export const characterDataDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Character Data"
					]
				}
			},
			"options": [
				{
					"name": "GET API Ability Scores",
					"value": "GET API Ability Scores",
					"action": "Get an ability score by index.",
					"description": "# Ability Score\n\nRepresents one of the six abilities that describes a creature's physical and mental characteristics. The three main rolls of the game - the ability check, the saving throw, and the attack roll - rely on the ability scores. [[SRD p76](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=76)]\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/ability-scores/{{$parameter[\"index\"]}}"
						}
					}
				},
				{
					"name": "GET API Alignments",
					"value": "GET API Alignments",
					"action": "Get an alignment by index.",
					"description": "# Alignment\n\nA typical creature in the game world has an alignment, which broadly describes its moral and personal attitudes. Alignment is a combination of two factors: one identifies morality (good, evil, or neutral), and the other describes attitudes toward society and order (lawful, chaotic, or neutral). Thus, nine distinct alignments define the possible combinations.[[SRD p58](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=58)]\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/alignments/{{$parameter[\"index\"]}}"
						}
					}
				},
				{
					"name": "GET API Backgrounds",
					"value": "GET API Backgrounds",
					"action": "Get a background by index.",
					"description": "# Background\n\nEvery story has a beginning. Your character's background reveals where you came from, how you became an adventurer, and your place in the world. Choosing a background provides you with important story cues about your character's identity. [[SRD p60](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=60)]\n\n_Note:_ acolyte is the only background included in the SRD.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/backgrounds/{{$parameter[\"index\"]}}"
						}
					}
				},
				{
					"name": "GET API Languages",
					"value": "GET API Languages",
					"action": "Get a language by index.",
					"description": "# Language\n\nYour race indicates the languages your character can speak by default, and your background might give you access to one or more additional languages of your choice. [[SRD p59](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=59)]\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/languages/{{$parameter[\"index\"]}}"
						}
					}
				},
				{
					"name": "GET API Proficiencies",
					"value": "GET API Proficiencies",
					"action": "Get a proficiency by index.",
					"description": "# Proficiency \n\nBy virtue of race, class, and background a character is proficient at using certain skills, weapons, and equipment. Characters can also gain additional proficiencies at higher levels or by multiclassing. A characters starting proficiencies are determined during character creation.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/proficiencies/{{$parameter[\"index\"]}}"
						}
					}
				},
				{
					"name": "GET API Skills",
					"value": "GET API Skills",
					"action": "Get a skill by index.",
					"description": "# Skill\n\nEach ability covers a broad range of capabilities, including skills that a character or a monster can be proficient in. A skill represents a specific aspect of an ability score, and an individual's proficiency in a skill demonstrates a focus on that aspect. [[SRD p77](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=77)]\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/skills/{{$parameter[\"index\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/ability-scores/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Character Data"
					],
					"operation": [
						"GET API Ability Scores"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the ability score to get.\n",
			"default": "cha",
			"type": "options",
			"options": [
				{
					"name": "Cha",
					"value": "cha"
				},
				{
					"name": "Con",
					"value": "con"
				},
				{
					"name": "Dex",
					"value": "dex"
				},
				{
					"name": "Int",
					"value": "int"
				},
				{
					"name": "Str",
					"value": "str"
				},
				{
					"name": "Wis",
					"value": "wis"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Character Data"
					],
					"operation": [
						"GET API Ability Scores"
					]
				}
			}
		},
		{
			"displayName": "GET /api/alignments/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Character Data"
					],
					"operation": [
						"GET API Alignments"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the alignment to get.\n",
			"default": "chaotic-neutral",
			"type": "options",
			"options": [
				{
					"name": "Chaotic Neutral",
					"value": "chaotic-neutral"
				},
				{
					"name": "Chaotic Evil",
					"value": "chaotic-evil"
				},
				{
					"name": "Chaotic Good",
					"value": "chaotic-good"
				},
				{
					"name": "Lawful Neutral",
					"value": "lawful-neutral"
				},
				{
					"name": "Lawful Evil",
					"value": "lawful-evil"
				},
				{
					"name": "Lawful Good",
					"value": "lawful-good"
				},
				{
					"name": "Neutral",
					"value": "neutral"
				},
				{
					"name": "Neutral Evil",
					"value": "neutral-evil"
				},
				{
					"name": "Neutral Good",
					"value": "neutral-good"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Character Data"
					],
					"operation": [
						"GET API Alignments"
					]
				}
			}
		},
		{
			"displayName": "GET /api/backgrounds/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Character Data"
					],
					"operation": [
						"GET API Backgrounds"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the background to get.\n",
			"default": "acolyte",
			"type": "options",
			"options": [
				{
					"name": "Acolyte",
					"value": "acolyte"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Character Data"
					],
					"operation": [
						"GET API Backgrounds"
					]
				}
			}
		},
		{
			"displayName": "GET /api/languages/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Character Data"
					],
					"operation": [
						"GET API Languages"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the language to get.\n",
			"default": "abyssal",
			"type": "options",
			"options": [
				{
					"name": "Abyssal",
					"value": "abyssal"
				},
				{
					"name": "Celestial",
					"value": "celestial"
				},
				{
					"name": "Common",
					"value": "common"
				},
				{
					"name": "Deep Speech",
					"value": "deep-speech"
				},
				{
					"name": "Draconic",
					"value": "draconic"
				},
				{
					"name": "Dwarvish",
					"value": "dwarvish"
				},
				{
					"name": "Elvish",
					"value": "elvish"
				},
				{
					"name": "Giant",
					"value": "giant"
				},
				{
					"name": "Gnomish",
					"value": "gnomish"
				},
				{
					"name": "Goblin",
					"value": "goblin"
				},
				{
					"name": "Halfling",
					"value": "halfling"
				},
				{
					"name": "Infernal",
					"value": "infernal"
				},
				{
					"name": "Orc",
					"value": "orc"
				},
				{
					"name": "Primordial",
					"value": "primordial"
				},
				{
					"name": "Sylvan",
					"value": "sylvan"
				},
				{
					"name": "Undercommon",
					"value": "undercommon"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Character Data"
					],
					"operation": [
						"GET API Languages"
					]
				}
			}
		},
		{
			"displayName": "GET /api/proficiencies/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Character Data"
					],
					"operation": [
						"GET API Proficiencies"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the proficiency to get.\n\nAvailable values can be found in the [`ResourceList`](#get-/api/-endpoint-) for `proficiencies`.\n",
			"default": "medium-armor",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Character Data"
					],
					"operation": [
						"GET API Proficiencies"
					]
				}
			}
		},
		{
			"displayName": "GET /api/skills/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Character Data"
					],
					"operation": [
						"GET API Skills"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "The `index` of the skill to get.\n",
			"default": "nature",
			"type": "options",
			"options": [
				{
					"name": "Acrobatics",
					"value": "acrobatics"
				},
				{
					"name": "Animal Handling",
					"value": "animal-handling"
				},
				{
					"name": "Arcana",
					"value": "arcana"
				},
				{
					"name": "Athletics",
					"value": "athletics"
				},
				{
					"name": "Deception",
					"value": "deception"
				},
				{
					"name": "History",
					"value": "history"
				},
				{
					"name": "Insight",
					"value": "insight"
				},
				{
					"name": "Intimidation",
					"value": "intimidation"
				},
				{
					"name": "Investigation",
					"value": "investigation"
				},
				{
					"name": "Medicine",
					"value": "medicine"
				},
				{
					"name": "Nature",
					"value": "nature"
				},
				{
					"name": "Perception",
					"value": "perception"
				},
				{
					"name": "Performance",
					"value": "performance"
				},
				{
					"name": "Persuasion",
					"value": "persuasion"
				},
				{
					"name": "Religion",
					"value": "religion"
				},
				{
					"name": "Sleight Of Hand",
					"value": "sleight-of-hand"
				},
				{
					"name": "Stealth",
					"value": "stealth"
				},
				{
					"name": "Survival",
					"value": "survival"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Character Data"
					],
					"operation": [
						"GET API Skills"
					]
				}
			}
		},
];
