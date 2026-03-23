<template>
  <div class="pl-2">
    <!-- <div>Sorted: {{ sorted }}</div> -->
    <!-- <div>links:</div>
    <div>{{ props.links }}</div> -->

    <div v-if="props.showTableDisplay">
      <v-table
        class="markdown-body dataTable"
        density="compact"
        aria-label="File attachments"
      >
        <thead>
          <tr>
            <th class="text-left">Filename</th>
            <th class="text-left">Last Updated</th>
            <th class="text-left">Size</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(attachment, index) in sorted"
            :key="attachment.attributes.url"
          >
            <td>
              <a
                :href="
                  'https://i2i.icjia-api.cloud' + attachment.attributes.url
                "
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ attachment.attributes.name.replace(/\.[^/.]+$/, "")
                }}{{ attachment.attributes.ext }}
                <span class="sr-only">(opens in a new window)</span>
              </a>
            </td>
            <td>
              {{ formatDate(attachment.attributes.updatedAt) }}
            </td>
            <td>
              {{ niceBytes(attachment.attributes.size) }}
            </td>
          </tr>
        </tbody>
      </v-table>
      <div v-if="props.links.length">
        <strong>{{ props.linkHeading }}</strong>

        <ul class="mt-2">
          <li v-for="(link, index) in props.links" :key="link.url">
            <a :href="link.url" target="_blank" rel="noopener noreferrer">
              {{ link.title }}
              <span class="sr-only">(opens in a new window)</span>
            </a>
            <div v-if="link.summary">{{ link.summary }}</div>
          </li>
        </ul>
      </div>
    </div>
    <div v-else>
      <div v-if="props.attachments.length">
        <strong v-if="attachmentHeading">{{ attachmentHeading }}</strong>
        <ul class="mt-2">
          <li
            v-for="(attachment, index) in props.attachments"
            :key="attachment.attributes.url"
          >
            <a
              :href="'https://dvfr.icjia-api.cloud' + attachment.attributes.url"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ attachment.attributes.name }}
              <span class="sr-only">(opens in a new window)</span>
            </a>
          </li>
        </ul>
      </div>
      <div v-if="props.links.length">
        <strong>{{ props.linkHeading }}</strong>

        <ul class="mt-2">
          <li v-for="(link, index) in props.links" :key="link.url">
            <a :href="link.url" target="_blank" rel="noopener noreferrer">
              {{ link.title }}
              <span class="sr-only">(opens in a new window)</span>
            </a>
            <div v-if="link.summary">{{ link.summary }}</div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
const navigation = ref(null);
const props = defineProps({
  attachments: {
    type: Array,
    default: [],
  },
  links: {
    type: Array,
    default: [],
  },
  attachmentHeading: {
    type: String,
    default: "Attachments",
  },
  linkHeading: {
    type: String,
    default: "External Links:",
  },
  showTableDisplay: {
    type: Boolean,
    default: true,
  },
});

const sorted = [...props.attachments].sort((a, b) =>
  (a.attributes?.updatedAt || "").localeCompare(b.attributes?.updatedAt || ""),
);

const niceBytes = (bytes, si = false, dp = 1) => {
  const thresh = si ? 1000 : 1024;

  if (Math.abs(bytes) < thresh) {
    return bytes + " B";
  }

  const units = si
    ? ["kB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"]
    : ["KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"];
  let u = -1;
  const r = 10 ** dp;

  do {
    bytes /= thresh;
    ++u;
  } while (
    Math.round(Math.abs(bytes) * r) / r >= thresh &&
    u < units.length - 1
  );

  return bytes.toFixed(dp) + " " + units[u];
};

const formatDate = (dateString) => {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateString).toLocaleDateString(undefined, options);
};
</script>

<style>
.markdown-body.dataTable {
  width: 100%;
  font-size: 14px;
}

.markdown-body .dataTable th {
  font-weight: 900;
  text-align: left;
  font-size: 0.8rem;
}

.markdown-body.dataTable td {
  font-weight: 400;
  text-align: left;
  font-size: 0.65rem;
}

/* TODO: a11y */
.v-table .v-table__wrapper > table > thead > tr > th {
  color: #000;
}
</style>
