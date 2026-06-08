import type { INodeProperties } from 'n8n-workflow';

export const applicationPasswordCredentialsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Application Password Credentials"
					]
				}
			},
			"options": [
				{
					"name": "Applications List Password Credentials",
					"value": "Applications List Password Credentials",
					"action": "Applications List Password Credentials",
					"description": "Get the passwordCredentials associated with an application.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/applications/{{$parameter[\"applicationObjectId\"]}}/passwordCredentials"
						}
					}
				},
				{
					"name": "Applications Update Password Credentials",
					"value": "Applications Update Password Credentials",
					"action": "Applications Update Password Credentials",
					"description": "Update passwordCredentials associated with an application.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/{{$parameter[\"tenantID\"]}}/applications/{{$parameter[\"applicationObjectId\"]}}/passwordCredentials"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /{tenantID}/applications/{applicationObjectId}/passwordCredentials",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application Password Credentials"
					],
					"operation": [
						"Applications List Password Credentials"
					]
				}
			}
		},
		{
			"displayName": "Application Object Id",
			"name": "applicationObjectId",
			"required": true,
			"description": "Application object ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Application Password Credentials"
					],
					"operation": [
						"Applications List Password Credentials"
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
						"Application Password Credentials"
					],
					"operation": [
						"Applications List Password Credentials"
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
						"Application Password Credentials"
					],
					"operation": [
						"Applications List Password Credentials"
					]
				}
			}
		},
		{
			"displayName": "PATCH /{tenantID}/applications/{applicationObjectId}/passwordCredentials",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application Password Credentials"
					],
					"operation": [
						"Applications Update Password Credentials"
					]
				}
			}
		},
		{
			"displayName": "Application Object Id",
			"name": "applicationObjectId",
			"required": true,
			"description": "Application object ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Application Password Credentials"
					],
					"operation": [
						"Applications Update Password Credentials"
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
						"Application Password Credentials"
					],
					"operation": [
						"Applications Update Password Credentials"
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
						"Application Password Credentials"
					],
					"operation": [
						"Applications Update Password Credentials"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Value",
			"name": "value",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "A collection of PasswordCredentials.",
			"routing": {
				"send": {
					"property": "value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application Password Credentials"
					],
					"operation": [
						"Applications Update Password Credentials"
					]
				}
			}
		},
];
