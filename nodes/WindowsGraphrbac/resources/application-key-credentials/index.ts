import type { INodeProperties } from 'n8n-workflow';

export const applicationKeyCredentialsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Application Key Credentials"
					]
				}
			},
			"options": [
				{
					"name": "Applications List Key Credentials",
					"value": "Applications List Key Credentials",
					"action": "Applications List Key Credentials",
					"description": "Get the keyCredentials associated with an application.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/applications/{{$parameter[\"applicationObjectId\"]}}/keyCredentials"
						}
					}
				},
				{
					"name": "Applications Update Key Credentials",
					"value": "Applications Update Key Credentials",
					"action": "Applications Update Key Credentials",
					"description": "Update the keyCredentials associated with an application.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/{{$parameter[\"tenantID\"]}}/applications/{{$parameter[\"applicationObjectId\"]}}/keyCredentials"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /{tenantID}/applications/{applicationObjectId}/keyCredentials",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application Key Credentials"
					],
					"operation": [
						"Applications List Key Credentials"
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
						"Application Key Credentials"
					],
					"operation": [
						"Applications List Key Credentials"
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
						"Application Key Credentials"
					],
					"operation": [
						"Applications List Key Credentials"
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
						"Application Key Credentials"
					],
					"operation": [
						"Applications List Key Credentials"
					]
				}
			}
		},
		{
			"displayName": "PATCH /{tenantID}/applications/{applicationObjectId}/keyCredentials",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application Key Credentials"
					],
					"operation": [
						"Applications Update Key Credentials"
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
						"Application Key Credentials"
					],
					"operation": [
						"Applications Update Key Credentials"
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
						"Application Key Credentials"
					],
					"operation": [
						"Applications Update Key Credentials"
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
						"Application Key Credentials"
					],
					"operation": [
						"Applications Update Key Credentials"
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
			"description": "A collection of KeyCredentials.",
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
						"Application Key Credentials"
					],
					"operation": [
						"Applications Update Key Credentials"
					]
				}
			}
		},
];
