---
title: User permissions are now watertight
navTitle: Watertight user permissions
description: A security update for businesses with more than one user. The limits you set for each user are now double-checked every time, however a request reaches Manager.
areas: [Security, Users]
---
If you share Manager with staff or an accountant, you decide what each person may see and do. This release makes sure those limits hold in every situation, not only on the screens people normally use.

Nothing looks different after you update, and nobody loses access they were given.

::: action
If you run the server edition and have users with limited access, update to this version. The cloud edition is already up to date. The desktop edition has one user and is not affected.
:::

## What was tightened

When a user is not allowed to do something, Manager does not offer it: the tab is missing, or the `Delete` button is not there. That works for everyone using Manager normally.

But a determined person with some technical skill does not have to use the buttons. They could send Manager a request it never offered them. In several places, Manager relied on the missing button and did not ask again whether the user was allowed.

Now it always asks. Think of it as checking the ticket at the door as well as at the box office.

## What is now checked every time

- **Deleting.** Only users you allowed to delete can delete. This covers single records, deleting several at once, and removing attachments.
- **Creating.** A user who may edit existing records, but not create new ones, cannot create a record by a back door.
- **Staying in your lane.** Permission for one kind of record cannot be used to change another kind. A user who may edit only sales invoices cannot reach customers, settings or anything else through the invoice screen.
- **Viewing.** Screens a user may not view are refused in every form, including the parts of a page that Manager loads separately.
- **The right business.** A user can work only in the businesses you assigned to them.

The same rules apply to access tokens used by other programs.

## Do you need to do anything?

For almost everyone: update, and that is all.

It is still a good moment to open `Users` and look over who can do what. The guide to [users and permissions](https://guides.manager.io/admin/users-and-permissions/) walks through the options.

::: note For developers
A program that connects to Manager with an access token keeps working as long as it stays within the permissions of that token. If it stops after this update, it was creating or deleting records without having been given that permission. Give the token the permission it needs. See [the API guide](https://guides.manager.io/admin/api/).
:::
