import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { commonDescription } from './resources/common';
import { characterDataDescription } from './resources/character-data';
import { classDescription } from './resources/class';
import { classResourceListsDescription } from './resources/class-resource-lists';
import { classLevelsDescription } from './resources/class-levels';
import { gameMechanicsDescription } from './resources/game-mechanics';
import { equipmentDescription } from './resources/equipment';
import { featsDescription } from './resources/feats';
import { featuresDescription } from './resources/features';
import { monstersDescription } from './resources/monsters';
import { racesDescription } from './resources/races';
import { rulesDescription } from './resources/rules';
import { spellsDescription } from './resources/spells';
import { subclassesDescription } from './resources/subclasses';
import { subracesDescription } from './resources/subraces';
import { traitsDescription } from './resources/traits';

export class Dnd5eapi implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Dnd5eapi',
                name: 'N8nDevDnd5eapi',
                icon: { light: 'file:./dnd5eapi.svg', dark: 'file:./dnd5eapi.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Introduction',
                defaults: { name: 'Dnd5eapi' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevDnd5eapiApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Common",
					"value": "Common",
					"description": ""
				},
				{
					"name": "Character Data",
					"value": "Character Data",
					"description": ""
				},
				{
					"name": "Class",
					"value": "Class",
					"description": ""
				},
				{
					"name": "Class Resource Lists",
					"value": "Class Resource Lists",
					"description": ""
				},
				{
					"name": "Class Levels",
					"value": "Class Levels",
					"description": ""
				},
				{
					"name": "Game Mechanics",
					"value": "Game Mechanics",
					"description": ""
				},
				{
					"name": "Equipment",
					"value": "Equipment",
					"description": ""
				},
				{
					"name": "Feats",
					"value": "Feats",
					"description": ""
				},
				{
					"name": "Features",
					"value": "Features",
					"description": ""
				},
				{
					"name": "Monsters",
					"value": "Monsters",
					"description": ""
				},
				{
					"name": "Races",
					"value": "Races",
					"description": ""
				},
				{
					"name": "Rules",
					"value": "Rules",
					"description": ""
				},
				{
					"name": "Spells",
					"value": "Spells",
					"description": ""
				},
				{
					"name": "Subclasses",
					"value": "Subclasses",
					"description": ""
				},
				{
					"name": "Subraces",
					"value": "Subraces",
					"description": ""
				},
				{
					"name": "Traits",
					"value": "Traits",
					"description": ""
				}
			],
			"default": ""
		},
		...commonDescription,
		...characterDataDescription,
		...classDescription,
		...classResourceListsDescription,
		...classLevelsDescription,
		...gameMechanicsDescription,
		...equipmentDescription,
		...featsDescription,
		...featuresDescription,
		...monstersDescription,
		...racesDescription,
		...rulesDescription,
		...spellsDescription,
		...subclassesDescription,
		...subracesDescription,
		...traitsDescription
                ],
        };
}
