import type { INodeProperties } from 'n8n-workflow';

export const applicationOwnersDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Application Owners"
					]
				}
			},
			"options": [
				{
					"name": "Applications Add Owner",
					"value": "Applications Add Owner",
					"action": "Applications Add Owner",
					"description": "Add an owner to an application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"tenantID\"]}}/applications/{{$parameter[\"applicationObjectId\"]}}/$links/owners"
						}
					}
				},
				{
					"name": "Applications Remove Owner",
					"value": "Applications Remove Owner",
					"action": "Applications Remove Owner",
					"description": "Remove a member from owners.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/{{$parameter[\"tenantID\"]}}/applications/{{$parameter[\"applicationObjectId\"]}}/$links/owners/{{$parameter[\"ownerObjectId\"]}}"
						}
					}
				},
				{
					"name": "Applications List Owners",
					"value": "Applications List Owners",
					"action": "Directory objects that are owners of the application.",
					"description": "The owners are a set of non-admin users who are allowed to modify this object.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/applications/{{$parameter[\"applicationObjectId\"]}}/owners"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /{tenantID}/applications/{applicationObjectId}/$links/owners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application Owners"
					],
					"operation": [
						"Applications Add Owner"
					]
				}
			}
		},
		{
			"displayName": "Application Object Id",
			"name": "applicationObjectId",
			"required": true,
			"description": "The object ID of the application to which to add the owner.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Application Owners"
					],
					"operation": [
						"Applications Add Owner"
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
						"Application Owners"
					],
					"operation": [
						"Applications Add Owner"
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
						"Application Owners"
					],
					"operation": [
						"Applications Add Owner"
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
						"Application Owners"
					],
					"operation": [
						"Applications Add Owner"
					]
				}
			}
		},
		{
			"displayName": "DELETE /{tenantID}/applications/{applicationObjectId}/$links/owners/{ownerObjectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application Owners"
					],
					"operation": [
						"Applications Remove Owner"
					]
				}
			}
		},
		{
			"displayName": "Application Object Id",
			"name": "applicationObjectId",
			"required": true,
			"description": "The object ID of the application from which to remove the owner.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Application Owners"
					],
					"operation": [
						"Applications Remove Owner"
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
						"Application Owners"
					],
					"operation": [
						"Applications Remove Owner"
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
						"Application Owners"
					],
					"operation": [
						"Applications Remove Owner"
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
						"Application Owners"
					],
					"operation": [
						"Applications Remove Owner"
					]
				}
			}
		},
		{
			"displayName": "GET /{tenantID}/applications/{applicationObjectId}/owners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application Owners"
					],
					"operation": [
						"Applications List Owners"
					]
				}
			}
		},
		{
			"displayName": "Application Object Id",
			"name": "applicationObjectId",
			"required": true,
			"description": "The object ID of the application for which to get owners.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Application Owners"
					],
					"operation": [
						"Applications List Owners"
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
						"Application Owners"
					],
					"operation": [
						"Applications List Owners"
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
						"Application Owners"
					],
					"operation": [
						"Applications List Owners"
					]
				}
			}
		},
];
