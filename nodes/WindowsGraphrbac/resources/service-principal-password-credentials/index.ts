import type { INodeProperties } from 'n8n-workflow';

export const servicePrincipalPasswordCredentialsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal Password Credentials"
					]
				}
			},
			"options": [
				{
					"name": "Service Principals List Password Credentials",
					"value": "Service Principals List Password Credentials",
					"action": "Service Principals List Password Credentials",
					"description": "Gets the passwordCredentials associated with a service principal.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/servicePrincipals/{{$parameter[\"objectId\"]}}/passwordCredentials"
						}
					}
				},
				{
					"name": "Service Principals Update Password Credentials",
					"value": "Service Principals Update Password Credentials",
					"action": "Service Principals Update Password Credentials",
					"description": "Updates the passwordCredentials associated with a service principal.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/{{$parameter[\"tenantID\"]}}/servicePrincipals/{{$parameter[\"objectId\"]}}/passwordCredentials"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /{tenantID}/servicePrincipals/{objectId}/passwordCredentials",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal Password Credentials"
					],
					"operation": [
						"Service Principals List Password Credentials"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"required": true,
			"description": "The object ID of the service principal.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal Password Credentials"
					],
					"operation": [
						"Service Principals List Password Credentials"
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
						"Service Principal Password Credentials"
					],
					"operation": [
						"Service Principals List Password Credentials"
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
						"Service Principal Password Credentials"
					],
					"operation": [
						"Service Principals List Password Credentials"
					]
				}
			}
		},
		{
			"displayName": "PATCH /{tenantID}/servicePrincipals/{objectId}/passwordCredentials",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal Password Credentials"
					],
					"operation": [
						"Service Principals Update Password Credentials"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"required": true,
			"description": "The object ID of the service principal.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal Password Credentials"
					],
					"operation": [
						"Service Principals Update Password Credentials"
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
						"Service Principal Password Credentials"
					],
					"operation": [
						"Service Principals Update Password Credentials"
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
						"Service Principal Password Credentials"
					],
					"operation": [
						"Service Principals Update Password Credentials"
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
						"Service Principal Password Credentials"
					],
					"operation": [
						"Service Principals Update Password Credentials"
					]
				}
			}
		},
];
