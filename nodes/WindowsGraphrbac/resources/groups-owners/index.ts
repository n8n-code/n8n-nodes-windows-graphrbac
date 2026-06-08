import type { INodeProperties } from 'n8n-workflow';

export const groupsOwnersDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Groups Owners"
					]
				}
			},
			"options": [
				{
					"name": "Groups Add Owner",
					"value": "Groups Add Owner",
					"action": "Groups Add Owner",
					"description": "Add an owner to a group.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"tenantID\"]}}/groups/{{$parameter[\"objectId\"]}}/$links/owners"
						}
					}
				},
				{
					"name": "Groups Remove Owner",
					"value": "Groups Remove Owner",
					"action": "Groups Remove Owner",
					"description": "Remove a member from owners.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/{{$parameter[\"tenantID\"]}}/groups/{{$parameter[\"objectId\"]}}/$links/owners/{{$parameter[\"ownerObjectId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /{tenantID}/groups/{objectId}/$links/owners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups Owners"
					],
					"operation": [
						"Groups Add Owner"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"required": true,
			"description": "The object ID of the application to which to add the owner.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups Owners"
					],
					"operation": [
						"Groups Add Owner"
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
						"Groups Owners"
					],
					"operation": [
						"Groups Add Owner"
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
						"Groups Owners"
					],
					"operation": [
						"Groups Add Owner"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Url",
			"name": "url",
			"type": "string",
			"default": "",
			"description": "A owner object URL, such as \"https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd\", where \"0b1f9851-1bf0-433f-aec3-cb9272f093dc\" is the tenantId and \"f260bbc4-c254-447b-94cf-293b5ec434dd\" is the objectId of the owner (user, application, servicePrincipal, group) to be added.",
			"routing": {
				"send": {
					"property": "url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups Owners"
					],
					"operation": [
						"Groups Add Owner"
					]
				}
			}
		},
		{
			"displayName": "DELETE /{tenantID}/groups/{objectId}/$links/owners/{ownerObjectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups Owners"
					],
					"operation": [
						"Groups Remove Owner"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"required": true,
			"description": "The object ID of the group from which to remove the owner.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups Owners"
					],
					"operation": [
						"Groups Remove Owner"
					]
				}
			}
		},
		{
			"displayName": "Owner Object Id",
			"name": "ownerObjectId",
			"required": true,
			"description": "Owner object id",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups Owners"
					],
					"operation": [
						"Groups Remove Owner"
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
						"Groups Owners"
					],
					"operation": [
						"Groups Remove Owner"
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
						"Groups Owners"
					],
					"operation": [
						"Groups Remove Owner"
					]
				}
			}
		},
];
