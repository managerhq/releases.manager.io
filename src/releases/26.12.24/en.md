---
title: User permissions are now enforced in more places
description: A security update for businesses with more than one user. In several places, Manager relied on not offering a user what they may not do. It now checks the limits you set again when the request arrives.
areas: [Security, Users]
---
If you share Manager with staff or an accountant, you decide what each person may see and do. This release closes several gaps where those limits held on the screens people normally use, but not against a request sent to Manager directly.

Nothing looks different after you update, and nobody loses access they were given.

::: action
If you run the server edition and have users with limited access, update to this version. The cloud edition is already up to date. The desktop edition has one user and is not affected.
:::

## What was tightened

When a user is not allowed to do something, Manager does not offer it: the tab is missing, or the `Delete` button is not there. That works for everyone using Manager normally.

But a determined person with some technical skill does not have to use the buttons. They could send Manager a request it never offered them. In several places, Manager relied on the missing button and did not ask again whether the user was allowed.

In those places, it now asks. Think of it as checking the ticket at the door as well as at the box office.

## What is now checked

- **Deleting.** Only users you allowed to delete can delete. This covers single records, deleting several at once, and removing attachments.
- **Creating.** A user who may edit existing records, but not create new ones, cannot create a record by a back door.
- **Staying in your lane.** Permission for one kind of record cannot be used to change another kind. A user who may edit only sales invoices cannot reach customers, settings or anything else through the invoice screen.
- **Viewing.** A screen a user may not view is now also refused when only a part of it is requested, such as the parts of a page that Manager loads separately.
- **The right business.** A user can work only in the businesses you assigned to them.

The same rules apply to access tokens used by other programs.

## Do you need to do anything?

For almost everyone: update, and that is all.

It is still a good moment to open `Users` and look over who can do what. The guide to [users and permissions](https://guides.manager.io/admin/users-and-permissions/) walks through the options.

::: note For developers
A program that connects to Manager with an access token keeps working as long as it stays within the permissions of that token. If it stops after this update, it was creating or deleting records without having been given that permission. Give the token the permission it needs. See [the API guide](https://guides.manager.io/admin/api/).
:::
