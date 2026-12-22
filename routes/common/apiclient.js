/////////////////////////////////////////////////////////////////////
// Copyright (c) Autodesk, Inc. All rights reserved
// Written by Autodesk Partner Development
//
// Permission to use, copy, modify, and distribute this software in
// object code form for any purpose and without fee is hereby granted,
// provided that the above copyright notice appears in all copies and
// that both that copyright notice and the limited warranty and
// restricted rights notice below appear in all supporting
// documentation.
//
// AUTODESK PROVIDES THIS PROGRAM "AS IS" AND WITH ALL FAULTS.
// AUTODESK SPECIFICALLY DISCLAIMS ANY IMPLIED WARRANTY OF
// MERCHANTABILITY OR FITNESS FOR A PARTICULAR USE.  AUTODESK, INC.
// DOES NOT WARRANT THAT THE OPERATION OF THE PROGRAM WILL BE
// UNINTERRUPTED OR ERROR FREE.
/////////////////////////////////////////////////////////////////////
'use strict';   

///////////////////////////////////////////////////////////////////////
/// Call the Rest API
///////////////////////////////////////////////////////////////////////
async function apiClientCallAsync( requestMethod, url,  access_token, body=null ){
    const method = requestMethod.toUpperCase();
    if (!['GET', 'POST', 'PATCH', 'DELETE'].includes(method)) {
        throw {
            statusCode: 400,
            statusMessage: 'request method is not supported'
        };
    }

    const options = {
        method: method,
        headers: {
            Authorization: 'Bearer ' + access_token,
            'Content-Type': 'application/json'
        }
    };
    if (method === 'POST' || method === 'PATCH') {
        options.headers.Accept = 'application/json';
        options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);
    const text = await response.text();
    if (response.status >= 400) {
        console.log('error code: ' + response.status + ' response message: ' + response.statusText);
        throw {
            statusCode: response.status,
            statusMessage: response.statusText
        };
    }

    let resp;
    try {
        resp = JSON.parse(text);
    } catch (e) {
        resp = text;
    }
    return {
        statusCode: response.status,
        headers: Object.fromEntries(response.headers),
        body: resp
    };
}

module.exports = 
{ 
    apiClientCallAsync
};
    