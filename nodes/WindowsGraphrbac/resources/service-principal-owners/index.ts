import type { INodeProperties } from 'n8n-workflow';

export const servicePrincipalOwnersDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal Owners"
					]
				}
			},
			"options": [
				{
					"name": "Service Principals Add Owner",
					"value": "Service Principals Add Owner",
					"action": "Service Principals Add Owner",
					"description": "Add an owner to a service principal.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"tenantID\"]}}/servicePrincipals/{{$parameter[\"objectId\"]}}/$links/owners"
						}
					}
				},
				{
					"name": "Service Principals Remove Owner",
					"value": "Service Principals Remove Owner",
					"action": "Service Principals Remove Owner",
					"description": "Remove a member from owners.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/{{$parameter[\"tenantID\"]}}/servicePrincipals/{{$parameter[\"objectId\"]}}/$links/owners/{{$parameter[\"ownerObjectId\"]}}"
						}
					}
				},
				{
					"name": "Service Principals List Owners",
					"value": "Service Principals List Owners",
					"action": "Directory objects that are owners of this service principal.",
					"description": "The owners are a set of non-admin users who are allowed to modify this object.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/servicePrincipals/{{$parameter[\"objectId\"]}}/owners"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /{tenantID}/servicePrincipals/{objectId}/$links/owners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal Owners"
					],
					"operation": [
						"Service Principals Add Owner"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"required": true,
			"description": "The object ID of the service principal to which to add the owner.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal Owners"
					],
					"operation": [
						"Service Principals Add Owner"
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
						"Service Principal Owners"
					],
					"operation": [
						"Service Principals Add Owner"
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
						"Service Principal Owners"
					],
					"operation": [
						"Service Principals Add Owner"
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
						"Service Principal Owners"
					],
					"operation": [
						"Service Principals Add Owner"
					]
				}
			}
		},
		{
			"displayName": "DELETE /{tenantID}/servicePrincipals/{objectId}/$links/owners/{ownerObjectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal Owners"
					],
					"operation": [
						"Service Principals Remove Owner"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"required": true,
			"description": "The object ID of the service principal from which to remove the owner.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal Owners"
					],
					"operation": [
						"Service Principals Remove Owner"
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
						"Service Principal Owners"
					],
					"operation": [
						"Service Principals Remove Owner"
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
						"Service Principal Owners"
					],
					"operation": [
						"Service Principals Remove Owner"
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
						"Service Principal Owners"
					],
					"operation": [
						"Service Principals Remove Owner"
					]
				}
			}
		},
		{
			"displayName": "GET /{tenantID}/servicePrincipals/{objectId}/owners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal Owners"
					],
					"operation": [
						"Service Principals List Owners"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"required": true,
			"description": "The object ID of the service principal for which to get owners.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal Owners"
					],
					"operation": [
						"Service Principals List Owners"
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
						"Service Principal Owners"
					],
					"operation": [
						"Service Principals List Owners"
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
						"Service Principal Owners"
					],
					"operation": [
						"Service Principals List Owners"
					]
				}
			}
		},
];
