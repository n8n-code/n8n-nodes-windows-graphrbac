import type { INodeProperties } from 'n8n-workflow';

export const applicationDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					]
				}
			},
			"options": [
				{
					"name": "Applications List",
					"value": "Applications List",
					"action": "Applications List",
					"description": "Lists applications by filter parameters.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/applications"
						}
					}
				},
				{
					"name": "Applications Create",
					"value": "Applications Create",
					"action": "Applications Create",
					"description": "Create a new application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"tenantID\"]}}/applications"
						}
					}
				},
				{
					"name": "Applications Delete",
					"value": "Applications Delete",
					"action": "Applications Delete",
					"description": "Delete an application.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/{{$parameter[\"tenantID\"]}}/applications/{{$parameter[\"applicationObjectId\"]}}"
						}
					}
				},
				{
					"name": "Applications Get",
					"value": "Applications Get",
					"action": "Applications Get",
					"description": "Get an application by object ID.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/applications/{{$parameter[\"applicationObjectId\"]}}"
						}
					}
				},
				{
					"name": "Applications Patch",
					"value": "Applications Patch",
					"action": "Applications Patch",
					"description": "Update an existing application.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/{{$parameter[\"tenantID\"]}}/applications/{{$parameter[\"applicationObjectId\"]}}"
						}
					}
				},
				{
					"name": "Deleted Applications Hard Delete",
					"value": "Deleted Applications Hard Delete",
					"action": "Deleted Applications Hard Delete",
					"description": "Hard-delete an application.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/{{$parameter[\"tenantID\"]}}/deletedApplications/{{$parameter[\"applicationObjectId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /{tenantID}/applications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Applications List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "The filters to apply to the operation.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Applications List"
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
						"Application"
					],
					"operation": [
						"Applications List"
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
						"Application"
					],
					"operation": [
						"Applications List"
					]
				}
			}
		},
		{
			"displayName": "POST /{tenantID}/applications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Applications Create"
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
						"Application"
					],
					"operation": [
						"Applications Create"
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
						"Application"
					],
					"operation": [
						"Applications Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"description": "The display name of the application.",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Applications Create"
					]
				}
			}
		},
		{
			"displayName": "Identifier Uris",
			"name": "identifierUris",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A collection of URIs for the application.",
			"routing": {
				"send": {
					"property": "identifierUris",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Applications Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /{tenantID}/applications/{applicationObjectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Applications Delete"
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
						"Application"
					],
					"operation": [
						"Applications Delete"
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
						"Application"
					],
					"operation": [
						"Applications Delete"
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
						"Application"
					],
					"operation": [
						"Applications Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /{tenantID}/applications/{applicationObjectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Applications Get"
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
						"Application"
					],
					"operation": [
						"Applications Get"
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
						"Application"
					],
					"operation": [
						"Applications Get"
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
						"Application"
					],
					"operation": [
						"Applications Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /{tenantID}/applications/{applicationObjectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Applications Patch"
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
						"Application"
					],
					"operation": [
						"Applications Patch"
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
						"Application"
					],
					"operation": [
						"Applications Patch"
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
						"Application"
					],
					"operation": [
						"Applications Patch"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"description": "The display name of the application.",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Applications Patch"
					]
				}
			}
		},
		{
			"displayName": "Identifier Uris",
			"name": "identifierUris",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A collection of URIs for the application.",
			"routing": {
				"send": {
					"property": "identifierUris",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Applications Patch"
					]
				}
			}
		},
		{
			"displayName": "DELETE /{tenantID}/deletedApplications/{applicationObjectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Deleted Applications Hard Delete"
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
						"Application"
					],
					"operation": [
						"Deleted Applications Hard Delete"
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
						"Application"
					],
					"operation": [
						"Deleted Applications Hard Delete"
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
						"Application"
					],
					"operation": [
						"Deleted Applications Hard Delete"
					]
				}
			}
		},
];
