import type { INodeProperties } from 'n8n-workflow';

export const objectsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Objects"
					]
				}
			},
			"options": [
				{
					"name": "Objects Get Objects By Object Ids",
					"value": "Objects Get Objects By Object Ids",
					"action": "Objects Get Objects By Object Ids",
					"description": "Gets the directory objects specified in a list of object IDs. You can also specify which resource collections (users, groups, etc.) should be searched by specifying the optional types parameter.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"tenantID\"]}}/getObjectsByObjectIds"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /{tenantID}/getObjectsByObjectIds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Objects"
					],
					"operation": [
						"Objects Get Objects By Object Ids"
					]
				}
			}
		},
		{
			"displayName": "Api Version",
			"name": "api-version",
			"required": true,
			"description": "Client API version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api-version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Objects"
					],
					"operation": [
						"Objects Get Objects By Object Ids"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID",
			"name": "tenantID",
			"required": true,
			"description": "The tenant ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Objects"
					],
					"operation": [
						"Objects Get Objects By Object Ids"
					]
				}
			}
		},
		{
			"displayName": "Include Directory Object References",
			"name": "includeDirectoryObjectReferences",
			"type": "boolean",
			"default": true,
			"description": "If true, also searches for object IDs in the partner tenant.",
			"routing": {
				"send": {
					"property": "includeDirectoryObjectReferences",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Objects"
					],
					"operation": [
						"Objects Get Objects By Object Ids"
					]
				}
			}
		},
		{
			"displayName": "Object Ids",
			"name": "objectIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The requested object IDs.",
			"routing": {
				"send": {
					"property": "objectIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Objects"
					],
					"operation": [
						"Objects Get Objects By Object Ids"
					]
				}
			}
		},
		{
			"displayName": "Types",
			"name": "types",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The requested object types.",
			"routing": {
				"send": {
					"property": "types",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Objects"
					],
					"operation": [
						"Objects Get Objects By Object Ids"
					]
				}
			}
		},
];
