/* eslint-disable @typescript-eslint/no-var-requires */
require("dotenv").config();

const fs = require("fs");
const path = require("path");
const axios = require("axios");
const moment = require("moment");
const jsonfile = require("jsonfile");
const _ = require("lodash");
const yaml = require("yaml");
const contentDir = path.join(__dirname, "../content");
const SITE_URL = process.env.NUXT_PUBLIC_BASE_URL;
const API = process.env.NUXT_PUBLIC_API_BASE_URL;

const query = `query {
  biographies (
    sort: "lastName:asc"
  ) {
     id
    firstName
    lastName
    fullName
    title: fullName
    position: title
    suffix
    summary: bio
    slug
    updated_at
    published_at
    affiliation
    sortField
    sortModifier
    searchMeta
    
  }
}`;

async function getBiographies() {
  const { data } = await axios.post(API, {
    query,
  });
  console.log(data);
}
