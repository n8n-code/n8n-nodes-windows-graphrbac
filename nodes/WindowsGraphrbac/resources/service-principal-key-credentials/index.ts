import type { INodeProperties } from 'n8n-workflow';

export const servicePrincipalKeyCredentialsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal Key Credentials"
					]
				}
			},
			"options": [
				{
					"name": "Service Principals List Key Credentials",
					"value": "Service Principals List Key Credentials",
					"action": "Service Principals List Key Credentials",
					"description": "Get the keyCredentials associated with the specified service principal.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/servicePrincipals/{{$parameter[\"objectId\"]}}/keyCredentials"
						}
					}
				},
				{
					"name": "Service Principals Update Key Credentials",
					"value": "Service Principals Update Key Credentials",
					"action": "Service Principals Update Key Credentials",
					"description": "Update the keyCredentials associated with a service principal.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/{{$parameter[\"tenantID\"]}}/servicePrincipals/{{$parameter[\"objectId\"]}}/keyCredentials"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /{tenantID}/servicePrincipals/{objectId}/keyCredentials",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal Key Credentials"
					],
					"operation": [
						"Service Principals List Key Credentials"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"required": true,
			"description": "The object ID of the service principal for which to get keyCredentials.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal Key Credentials"
					],
					"operation": [
						"Service Principals List Key Credentials"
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
						"Service Principal Key Credentials"
					],
					"operation": [
						"Service Principals List Key Credentials"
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
						"Service Principal Key Credentials"
					],
					"operation": [
						"Service Principals List Key Credentials"
					]
				}
			}
		},
		{
			"displayName": "PATCH /{tenantID}/servicePrincipals/{objectId}/keyCredentials",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal Key Credentials"
					],
					"operation": [
						"Service Principals Update Key Credentials"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"required": true,
			"description": "The object ID for which to get service principal information.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal Key Credentials"
					],
					"operation": [
						"Service Principals Update Key Credentials"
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
						"Service Principal Key Credentials"
					],
					"operation": [
						"Service Principals Update Key Credentials"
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
						"Service Principal Key Credentials"
					],
					"operation": [
						"Service Principals Update Key Credentials"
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
						"Service Principal Key Credentials"
					],
					"operation": [
						"Service Principals Update Key Credentials"
					]
				}
			}
		},
];
